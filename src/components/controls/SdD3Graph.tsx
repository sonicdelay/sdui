import {
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useId,
  useRef,
  useState
} from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type {
  SdD3GraphConfig,
  SdD3GraphData,
  SdD3GraphPoint
} from "../../models/sd-d3-graph";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

const DEFAULT_POINTS: SdD3GraphPoint[] = [
  { x: 1, y: 1.2 },
  { x: 1.6, y: 2.4 },
  { x: 2.2, y: 1.8 },
  { x: 2.9, y: 3.1 },
  { x: 3.4, y: 2.7 },
  { x: 4.1, y: 4.2 },
  { x: 4.7, y: 3.6 },
  { x: 5.3, y: 5.1 },
  { x: 6.0, y: 4.4 },
  { x: 6.6, y: 6.2 },
  { x: 7.2, y: 5.5 },
  { x: 7.8, y: 6.9 }
];

const DEFAULT_CONFIG: Required<
  Pick<
    SdD3GraphConfig,
    "width" | "height" | "r" | "fill" | "opacity" | "scaleExtent"
  >
> = {
  width: 460,
  height: 400,
  r: 8,
  fill: "var(--sd-color-primary)",
  opacity: 0.6,
  scaleExtent: [0.5, 20]
};

const MARGIN = { top: 10, right: 30, bottom: 30, left: 60 };
const TICK_COUNT = 5;

interface SdD3GraphProps extends SdComponentProps<
  SdD3GraphData,
  SdD3GraphConfig
> {
}

interface SdGraphTransform {
  x: number;
  y: number;
  k: number;
}

const IDENTITY: SdGraphTransform = { x: 0, y: 0, k: 1 };

const num = (input: unknown, fallback: number): number => {
  const n = Number(input);
  return Number.isFinite(n) ? n : fallback;
};

const domainOf = (
  points: SdD3GraphPoint[],
  key: "x" | "y"
): [number, number] => {
  const values = points.map((p) => p[key]).filter((v) => Number.isFinite(v));
  if (values.length === 0) return [0, 1];
  const min = Math.min(...values);
  const max = Math.max(...values);
  return min === max ? [min - 1, max + 1] : [min, max];
};

const ticksOf = (
  domain: [number, number],
  transform: SdGraphTransform,
  plotSize: number
): Array<{ pos: number; label: string }> =>
  Array.from({ length: TICK_COUNT + 1 }, (_, index) => {
    const pos = (index / TICK_COUNT) * plotSize;
    const data =
      domain[0] +
      ((pos - transform.x) / transform.k / plotSize) *
        (domain[1] - domain[0]);
    return { pos, label: Number(data.toFixed(2)).toString() };
  });

const SdD3Graph = (props: SdD3GraphProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  useSdEventIn(eventIn, onChange);

  const handleClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (typeof rest.onClick === "function") rest.onClick(event);
    onChange?.({ type: "click", payload: { value } });
  };

  const rawPoints = Array.isArray(value)
    ? value
    : value && Array.isArray(value.points)
      ? value.points
      : [];
  const points = rawPoints.length > 0 ? rawPoints : DEFAULT_POINTS;

  const width = num(config?.width, DEFAULT_CONFIG.width);
  const height = num(config?.height, DEFAULT_CONFIG.height);
  const r = num(config?.r, DEFAULT_CONFIG.r);
  const opacity = num(config?.opacity, DEFAULT_CONFIG.opacity);
  const fill = config?.fill ?? DEFAULT_CONFIG.fill;
  const xDomain = config?.xDomain ?? domainOf(points, "x");
  const yDomain = config?.yDomain ?? domainOf(points, "y");
  const scaleExtent: [number, number] =
    Array.isArray(config?.scaleExtent) && config.scaleExtent.length === 2
      ? [
          num(config.scaleExtent[0], DEFAULT_CONFIG.scaleExtent[0]),
          num(config.scaleExtent[1], DEFAULT_CONFIG.scaleExtent[1])
        ]
      : DEFAULT_CONFIG.scaleExtent;
  const title = config?.title ?? "";
  const xLabel = config?.xLabel ?? "";
  const yLabel = config?.yLabel ?? "";

  const plotWidth = Math.max(1, width - MARGIN.left - MARGIN.right);
  const plotHeight = Math.max(1, height - MARGIN.top - MARGIN.bottom);
  const clipId = useId().replace(/:/g, "");
  const overlayRef = useRef<SVGRectElement | null>(null);
  const pan = useRef<{ x: number; y: number } | undefined>(undefined);
  const [transform, setTransform] = useState<SdGraphTransform>(IDENTITY);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = overlay.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width) * plotWidth;
      const py = ((event.clientY - rect.top) / rect.height) * plotHeight;
      setTransform((prev) => {
        const factor = Math.exp(-event.deltaY * 0.002);
        const k = Math.min(
          scaleExtent[1],
          Math.max(scaleExtent[0], prev.k * factor)
        );
        const ratio = k / prev.k;
        return {
          k,
          x: px - (px - prev.x) * ratio,
          y: py - (py - prev.y) * ratio
        };
      });
    };
    overlay.addEventListener("wheel", onWheel, { passive: false });
    return () => overlay.removeEventListener("wheel", onWheel);
  }, [plotWidth, plotHeight, scaleExtent[0], scaleExtent[1]]);

  const xOf = (x: number) =>
    ((x - xDomain[0]) / (xDomain[1] - xDomain[0] || 1)) * plotWidth *
      transform.k +
    transform.x;
  const yOf = (y: number) =>
    plotHeight -
    ((y - yDomain[0]) / (yDomain[1] - yDomain[0] || 1)) * plotHeight *
      transform.k +
    transform.y;

  const xTicks = ticksOf(xDomain, transform, plotWidth);
  const yTicks = ticksOf(yDomain, transform, plotHeight);

  const onPointerDown = (event: ReactPointerEvent<SVGRectElement>) => {
    pan.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<SVGRectElement>) => {
    if (!pan.current) return;
    const dx = event.clientX - pan.current.x;
    const dy = event.clientY - pan.current.y;
    pan.current = { x: event.clientX, y: event.clientY };
    setTransform((prev) => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
  };

  const onPointerUp = () => {
    pan.current = undefined;
  };

  return (
    <div {...rest} className={sdClass("sd-d3-graph", className)} onClick={handleClick}>
      {title && <h2 className="sd-d3-graph__title">{title}</h2>}
      <svg
        width={width}
        height={height}
        className="sd-d3-graph__svg"
        role="img"
        aria-label={title || "Scatter graph"}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={plotWidth} height={plotHeight} />
          </clipPath>
        </defs>
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          <g className="d3graph-x-axis" transform={`translate(0,${plotHeight})`}>
            <line x1="0" y1="0" x2={plotWidth} y2="0" className="d3graph-axis-line" />
            {xTicks.map((tick, index) => (
              <g key={`x-${index}`} transform={`translate(${tick.pos},0)`}>
                <line y2="6" className="d3graph-axis-line" />
                <text y="20" textAnchor="middle" className="d3graph-tick-label">
                  {tick.label}
                </text>
              </g>
            ))}
          </g>
          <g className="d3graph-y-axis">
            <line x1="0" y1="0" x2="0" y2={plotHeight} className="d3graph-axis-line" />
            {yTicks.map((tick, index) => (
              <g key={`y-${index}`} transform={`translate(0,${tick.pos})`}>
                <line x2="-6" className="d3graph-axis-line" />
                <text x="-10" dy="0.32em" textAnchor="end" className="d3graph-tick-label">
                  {tick.label}
                </text>
              </g>
            ))}
          </g>
          {xLabel && (
            <text
              className="d3graph-x-label"
              x={plotWidth / 2}
              y={plotHeight + 26}
              textAnchor="middle"
            >
              {xLabel}
            </text>
          )}
          {yLabel && (
            <text
              className="d3graph-y-label"
              transform={`translate(-44,${plotHeight / 2}) rotate(-90)`}
              textAnchor="middle"
            >
              {yLabel}
            </text>
          )}
          <g clipPath={`url(#${clipId})`}>
            {points.map((point, index) => (
              <circle
                key={`${point.x}-${point.y}-${index}`}
                className="d3graph-point"
                r={r}
                fill={fill}
                opacity={opacity}
                cx={xOf(point.x)}
                cy={yOf(point.y)}
              />
            ))}
          </g>
          <rect
            ref={overlayRef}
            className="d3graph-zoom-overlay"
            width={plotWidth}
            height={plotHeight}
            fill="none"
            pointerEvents="all"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onLostPointerCapture={onPointerUp}
            onDoubleClick={() => setTransform(IDENTITY)}
          />
        </g>
      </svg>
      {children}
    </div>
  );
};

export default SdD3Graph;

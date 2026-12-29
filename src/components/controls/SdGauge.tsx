import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdGaugeConfig, SdGaugeValue } from "../../models/sd-gauge";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";
import { sdWaveNumber } from "../sd-wave-utils";

interface SdGaugeProps extends SdComponentProps<SdGaugeValue, SdGaugeConfig> {
}

const DEFAULT_CONFIG: SdGaugeConfig = { source: "sin", min: -1, max: 1 };

const SdGauge = (props: SdGaugeProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const min = settings.min ?? -1;
  const max = settings.max ?? 1;
  const source = settings.source ?? "sin";
  const raw = sdWaveNumber(value, source);
  const clamped = Math.max(min, Math.min(max, raw));
  const percent = Math.max(
    0,
    Math.min(1, max - min === 0 ? 0 : (clamped - min) / (max - min))
  );
  const display = Math.round(percent * 100);
  const color = `hsl(${percent * 120}, 80%, 50%)`;

  return (
    <div {...rest} className={sdClass("sd-gauge", className)}>
      {settings.title && <h2 className="sd-gauge__title">{settings.title}</h2>}
      <svg viewBox="0 0 110 110" width="150px" aria-label={`${display}%`}>
        <circle
          r="50"
          cx="55"
          cy="55"
          stroke="var(--sd-color-border-strong)"
          strokeWidth="10"
          fill="none"
          strokeDasharray="270 90"
          strokeDashoffset="0"
          pathLength="360"
          strokeLinecap="round"
          transform="rotate(135 55 55)"
        />
        <circle
          r="50"
          cx="55"
          cy="55"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={`${270 * percent} ${360 - 270 * percent}`}
          strokeDashoffset="0"
          strokeLinecap="round"
          pathLength="360"
          transform="rotate(135 55 55)"
        />
        <text
          x="55"
          y="55"
          textAnchor="middle"
          alignmentBaseline="middle"
          stroke={color}
        >
          {display}%
        </text>
      </svg>
      {children}
    </div>
  );
};

export default SdGauge;

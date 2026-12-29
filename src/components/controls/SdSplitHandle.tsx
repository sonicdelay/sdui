import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdSplitHandleConfig } from "../../models/sd-split-handle";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

export const SD_SPLIT_HANDLE_WIDTH = 4;
const KEYBOARD_STEP = 16;

interface SdSplitHandleProps extends SdComponentProps<
  number,
  SdSplitHandleConfig
> {
}

const DEFAULT_CONFIG: SdSplitHandleConfig = {
  label: "Resize pane",
  sign: 1,
  orientation: "vertical"
};

const SdSplitHandle = (props: SdSplitHandleProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  const label = settings.label ?? "Resize pane";
  const sign = settings.sign ?? 1;
  const horizontal = settings.orientation === "horizontal";
  const cursor = horizontal ? "row-resize" : "col-resize";
  const plusKey = horizontal ? "ArrowDown" : "ArrowRight";
  const minusKey = horizontal ? "ArrowUp" : "ArrowLeft";
  const [dragging, setDragging] = useState(false);
  const lastPos = useRef(0);
  useSdEventIn(eventIn, onChange);

  useEffect(() => {
    if (!dragging) return;
    document.body.style.userSelect = "none";
    document.body.style.cursor = cursor;
    return () => {
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
  }, [dragging, cursor]);

  const resize = (delta: number) => {
    settings.onResize?.(delta, sign);
    onChange?.({ type: "resize", payload: { value: delta, sign } });
  };

  const reset = () => {
    settings.onReset?.();
    onChange?.({ type: "reset", payload: { value } });
  };

  const positionOf = (event: PointerEvent<HTMLElement>) =>
    horizontal ? event.clientY : event.clientX;

  return (
    <div
      {...rest}
      role="separator"
      aria-orientation={horizontal ? "horizontal" : "vertical"}
      aria-label={label}
      title="Drag to resize, double-click to reset"
      tabIndex={0}
      data-dragging={dragging}
      onPointerDown={(event) => {
        if (typeof rest.onPointerDown === "function") rest.onPointerDown(event);
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        lastPos.current = positionOf(event);
        setDragging(true);
      }}
      onPointerMove={(event) => {
        if (typeof rest.onPointerMove === "function") rest.onPointerMove(event);
        if (!dragging) return;
        const pos = positionOf(event);
        const delta = pos - lastPos.current;
        lastPos.current = pos;
        if (delta !== 0) resize(sign * delta);
      }}
      onPointerUp={(event) => {
        if (typeof rest.onPointerUp === "function") rest.onPointerUp(event);
        setDragging(false);
      }}
      onPointerCancel={(event) => {
        if (typeof rest.onPointerCancel === "function") rest.onPointerCancel(event);
        setDragging(false);
      }}
      onLostPointerCapture={(event) => {
        if (typeof rest.onLostPointerCapture === "function")
          rest.onLostPointerCapture(event);
        setDragging(false);
      }}
      onDoubleClick={(event) => {
        if (typeof rest.onDoubleClick === "function") rest.onDoubleClick(event);
        reset();
      }}
      onKeyDown={(event) => {
        if (typeof rest.onKeyDown === "function") rest.onKeyDown(event);
        if (event.key !== plusKey && event.key !== minusKey) return;
        event.preventDefault();
        resize(sign * (event.key === plusKey ? KEYBOARD_STEP : -KEYBOARD_STEP));
      }}
      style={{
        ...(horizontal ? { height: SD_SPLIT_HANDLE_WIDTH } : { width: SD_SPLIT_HANDLE_WIDTH }),
        ...((rest.style as object) ?? {})
      }}
      className={sdClass(
        "sd-split-handle",
        horizontal ? "sd-split-handle--horizontal" : "sd-split-handle--vertical",
        className
      )}
    >
      {children}
    </div>
  );
};

export default SdSplitHandle;

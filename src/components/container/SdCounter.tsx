import { useEffect, useState } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdCounterConfig } from "../../models/sd-counter";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";
import SdButton from "../controls/SdButton";
import SdCard from "../controls/SdCard";
import SdText from "../controls/SdText";

interface SdCounterProps extends SdComponentProps<number, SdCounterConfig> {
}

const DEFAULT_CONFIG: SdCounterConfig = {
  step: 1,
  label: "Counter"
};

const SdCounter = (props: SdCounterProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  const step = settings.step ?? 1;
  const initial = typeof value === "number" ? value : 0;
  const [count, setCount] = useState<number>(initial);

  useEffect(() => {
    setCount(initial);
  }, [initial]);

  const clamp = (candidate: number) =>
    Math.min(
      settings.max ?? Infinity,
      Math.max(settings.min ?? -Infinity, candidate)
    );

  useSdEventIn(eventIn, onChange, (event) => {
    if (event.type === "increment") setCount((current) => clamp(current + step));
    else if (event.type === "decrement")
      setCount((current) => clamp(current - step));
    else if (event.type === "reset") setCount(initial);
  });

  const update = (delta: number, type: "increment" | "decrement") => {
    const next = clamp(count + delta);
    if (next === count) return;
    setCount(next);
    onChange?.({ type, payload: { value: next } });
  };

  return (
    <SdCard
      {...rest}
      className={sdClass("sd-counter", className)}
      config={{ title: settings.label }}
    >
      <SdButton
        value="−"
        aria-label="Decrement"
        onClick={() => update(-step, "decrement")}
      />
      <SdText
        value={count}
        config={{ tag: "span" }}
        className="sd-counter__value"
        aria-live="polite"
      />
      <SdButton
        value="+"
        aria-label="Increment"
        onClick={() => update(step, "increment")}
      />
      {children}
    </SdCard>
  );
};

export default SdCounter;

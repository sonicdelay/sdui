import { type MouseEvent } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdDummyConfig, SdDummyValue } from "../../models/sd-dummy";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdDummyProps extends SdComponentProps<SdDummyValue, SdDummyConfig> {
}

const DEFAULT_CONFIG: SdDummyConfig = {
  title: "Dummy"
};

const DEFAULT_VALUE: SdDummyValue = "default value";

const format = (value: SdDummyValue) =>
  Array.isArray(value)
    ? value.join(", ")
    : typeof value === "object"
      ? JSON.stringify(value)
      : String(value ?? "");

const SdDummy = (props: SdDummyProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  const resolvedValue = (value ?? DEFAULT_VALUE) as SdDummyValue;
  const actions = settings.actions;

  useSdEventIn(eventIn, onChange, (event) => {
    const handler = actions?.[event.type];
    if (typeof handler === "function") {
      handler(event);
    }
  });

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (typeof rest.onClick === "function") rest.onClick(event);
    onChange?.({ type: "click", payload: { value: resolvedValue } });
  };

  return (
    <div
      {...rest}
      className={sdClass("sd-dummy", className)}
      onClick={handleClick}
    >
      {settings.title && <h2 className="sd-dummy__title">{settings.title}</h2>}
      {children ? (
        <div className="sd-dummy__children">{children}</div>
      ) : (
        <span className="sd-dummy__value">{format(resolvedValue)}</span>
      )}
    </div>
  );
};

export default SdDummy;

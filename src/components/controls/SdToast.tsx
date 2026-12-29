import { type MouseEvent } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdToastConfig, SdToastValue } from "../../models/sd-toast";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdToastProps extends SdComponentProps<SdToastValue, SdToastConfig> {
}

const DEFAULT_CONFIG: SdToastConfig = {};

const SdToast = (props: SdToastProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const toast: SdToastValue =
    typeof value === "string"
      ? { id: "toast", message: value, type: "info" }
      : value ?? { id: "toast", message: "" };

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (typeof rest.onClick === "function") rest.onClick(event);
    settings.onDismiss?.(toast.id);
    onChange?.({ type: "dismiss", payload: { id: toast.id } });
  };

  return (
    <div
      {...rest}
      className={sdClass(
        "sd-toast",
        `sd-toast--${toast.type ?? "info"}`,
        className
      )}
      onClick={handleClick}
    >
      {toast.message}
      {children}
    </div>
  );
};

export default SdToast;

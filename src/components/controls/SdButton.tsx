import { type MouseEvent } from "react";
import type { SdButtonConfig } from "../../models/sd-button";
import type { SdComponentProps } from "../../models/sd-component-props";
import { SD_BUTTON_VARIANTS, sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdButtonProps extends SdComponentProps<string, SdButtonConfig> {
}

const DEFAULT_CONFIG: SdButtonConfig = {
  variant: "primary",
  type: "button",
  disabled: false
};

const SdButton = (props: SdButtonProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (typeof rest.onClick === "function") rest.onClick(event);
    onChange?.({ type: "click", payload: { value } });
  };

  return (
    <button
      {...rest}
      type={settings.type}
      disabled={settings.disabled}
      className={sdClass(
        "sd-button",
        SD_BUTTON_VARIANTS[settings.variant ?? "primary"],
        className
      )}
      onClick={handleClick}
    >
      {settings.icon && (
        <span className="sd-button__icon" aria-hidden="true">
          {settings.icon}
        </span>
      )}
      {children ?? value ?? "Button"}
    </button>
  );
};

export default SdButton;

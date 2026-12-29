import { type MouseEvent } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type {
  SdIconButtonConfig,
  SdIconButtonValue
} from "../../models/sd-icon-button";
import { SdIcon } from "../sd-icon";
import { SD_BUTTON_VARIANTS, sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdIconButtonProps extends SdComponentProps<
  SdIconButtonValue,
  SdIconButtonConfig
> {
}

const DEFAULT_CONFIG: SdIconButtonConfig = { variant: "ghost" };

const SdIconButton = (props: SdIconButtonProps) => {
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
      type="button"
      title={settings.title}
      disabled={settings.disabled}
      className={sdClass(
        "sd-icon-button",
        SD_BUTTON_VARIANTS[settings.variant ?? "ghost"],
        className
      )}
      onClick={handleClick}
    >
      <SdIcon value={value} config={{ size: 16 }} />
      {children}
    </button>
  );
};

export default SdIconButton;

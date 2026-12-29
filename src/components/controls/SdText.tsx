import { type ElementType, type MouseEvent } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdTextConfig, SdTextTag } from "../../models/sd-text";
import { SD_TEXT_TONES, sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdTextProps extends SdComponentProps<string | number, SdTextConfig> {
}

const DEFAULT_CONFIG: SdTextConfig = {
  tag: "p",
  tone: "default"
};

const SdText = (props: SdTextProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  const Tag = (settings.tag ?? "p") as SdTextTag as ElementType;
  useSdEventIn(eventIn, onChange);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (typeof rest.onClick === "function") rest.onClick(event);
    onChange?.({ type: "click", payload: { value } });
  };

  return (
    <Tag
      {...rest}
      className={sdClass(
        "sd-text",
        SD_TEXT_TONES[settings.tone ?? "default"],
        className
      )}
      onClick={handleClick}
    >
      {children ?? value ?? ""}
    </Tag>
  );
};

export default SdText;

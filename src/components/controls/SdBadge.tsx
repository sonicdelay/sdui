import type { SdBadgeConfig } from "../../models/sd-badge";
import type { SdComponentProps } from "../../models/sd-component-props";
import { SD_BADGE_TONES, sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdBadgeProps extends SdComponentProps<string | number, SdBadgeConfig> {
}

const DEFAULT_CONFIG: SdBadgeConfig = {
  tone: "neutral"
};

const SdBadge = (props: SdBadgeProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  return (
    <span
      {...rest}
      className={sdClass(
        "sd-badge",
        SD_BADGE_TONES[settings.tone ?? "neutral"],
        className
      )}
    >
      {children ?? value ?? ""}
    </span>
  );
};

export default SdBadge;

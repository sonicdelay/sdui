import type { SdCardConfig } from "../../models/sd-card";
import type { SdComponentProps } from "../../models/sd-component-props";
import { captureSdChildEvents } from "../capture-child-events";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdCardProps extends SdComponentProps<unknown, SdCardConfig> {
}

const DEFAULT_CONFIG: SdCardConfig = {
  padded: true,
  captureChildEvents: false
};

const SdCard = (props: SdCardProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const content = settings.captureChildEvents
    ? captureSdChildEvents(children, (event) => onChange?.(event))
    : children;

  return (
    <div
      {...rest}
      className={sdClass(
        "sd-card",
        settings.padded && "sd-card--padded",
        className
      )}
    >
      {settings.title && <h3 className="sd-card__title">{settings.title}</h3>}
      {content ?? (value !== undefined ? String(value) : null)}
    </div>
  );
};

export default SdCard;

import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdWaveBarConfig, SdWaveData } from "../../models/sd-wave";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";
import { sdWaveNumber } from "../sd-wave-utils";

interface SdWaveBarProps extends SdComponentProps<SdWaveData, SdWaveBarConfig> {
}

const DEFAULT_CONFIG: SdWaveBarConfig = { source: "sin" };

const SdWaveBar = (props: SdWaveBarProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const source = settings.source ?? "sin";
  const v = sdWaveNumber(value, source);
  const hue = ((v + 1) / 2) * 120;

  return (
    <div {...rest} className={sdClass("sd-wavebar", className)}>
      {settings.title && (
        <h2 className="sd-wavebar__title">{settings.title}</h2>
      )}
      <div className="sd-wavebar__track">
        <div
          className="sd-wavebar__fill"
          style={{
            width: `${((v + 1) / 2) * 100}%`,
            backgroundColor: `hsl(${hue}, 90%, 45%)`
          }}
        />
      </div>
      {children}
    </div>
  );
};

export default SdWaveBar;

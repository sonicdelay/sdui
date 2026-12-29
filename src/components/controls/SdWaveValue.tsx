import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdWaveData, SdWaveValueConfig } from "../../models/sd-wave";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";
import { sdWaveNumber } from "../sd-wave-utils";

interface SdWaveValueProps extends SdComponentProps<
  SdWaveData,
  SdWaveValueConfig
> {
}

const DEFAULT_CONFIG: SdWaveValueConfig = { source: "sin" };

const SdWaveValue = (props: SdWaveValueProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const source = settings.source ?? "sin";
  const v = sdWaveNumber(value, source);

  return (
    <div {...rest} className={sdClass("sd-wavevalue", className)}>
      {settings.title && (
        <h2 className="sd-wavevalue__title">{settings.title}</h2>
      )}
      <span className="sd-wavevalue__value">{v.toFixed(4)}</span>
      {children}
    </div>
  );
};

export default SdWaveValue;

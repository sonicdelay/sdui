import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdWaveConfig, SdWaveData } from "../../models/sd-wave";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";
import { sdWaveNumber } from "../sd-wave-utils";

interface SdWaveProps extends SdComponentProps<SdWaveData, SdWaveConfig> {
}

const DEFAULT_CONFIG: SdWaveConfig = { source: "sin" };

const SdWave = (props: SdWaveProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const source = settings.source ?? "sin";
  const val = sdWaveNumber(value, source);
  const normalized = (val + 1) / 2;
  const hue = normalized * 120;
  const color = `hsl(${hue}, 90%, 45%)`;

  return (
    <div {...rest} className={sdClass("sd-wave", className)}>
      {settings.title && <h2 className="sd-wave__title">{settings.title}</h2>}
      <div className="sd-wave__value" style={{ color }}>
        {val.toFixed(4)}
      </div>
      <svg viewBox="0 0 200 60" className="sd-wave__svg">
        <line x1="0" y1="30" x2="200" y2="30" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
        <circle cx={normalized * 200} cy={30 - val * 25} r="6" fill={color} />
      </svg>
      {children}
    </div>
  );
};

export default SdWave;

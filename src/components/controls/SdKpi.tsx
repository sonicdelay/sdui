import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdKpiConfig } from "../../models/sd-kpi";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdKpiProps extends SdComponentProps<string | number, SdKpiConfig> {
}

const DEFAULT_CONFIG: SdKpiConfig = {};

const SdKpi = (props: SdKpiProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  return (
    <div {...rest} className={sdClass("sd-kpi", className)}>
      {settings.label && <div className="sd-kpi__label">{settings.label}</div>}
      <div className="sd-kpi__value">{value as string | number}</div>
      {children}
    </div>
  );
};

export default SdKpi;

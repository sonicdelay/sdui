import { type ChangeEvent, useId } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdSelectConfig, SdSelectOption } from "../../models/sd-select";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdSelectProps extends SdComponentProps<string, SdSelectConfig> {
}

const DEFAULT_CONFIG: SdSelectConfig = { options: [] };

const SdSelect = (props: SdSelectProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  const id = useId();
  useSdEventIn(eventIn, onChange);

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange?.({ type: "change", payload: { value: event.target.value } });
  };

  return (
    <div className={sdClass("sd-select-wrapper", className)}>
      {settings.label && (
        <label htmlFor={id} className="sd-select__label">
          {settings.label}
        </label>
      )}
      <select
        {...rest}
        id={typeof rest.id === "string" ? rest.id : id}
        aria-label={settings.label}
        value={value ?? ""}
        disabled={settings.disabled}
        className="sd-select"
        onChange={handleChange}
      >
        {settings.options?.map((opt: SdSelectOption) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {children}
    </div>
  );
};

export default SdSelect;

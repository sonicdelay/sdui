import { type ChangeEvent, type KeyboardEvent } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdInputConfig } from "../../models/sd-input";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdInputProps extends SdComponentProps<string, SdInputConfig> {
}

const DEFAULT_CONFIG: SdInputConfig = {
  type: "text",
  disabled: false,
  invalid: false
};

const SdInput = (props: SdInputProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.({ type: "change", payload: { value: event.target.value } });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (typeof rest.onKeyDown === "function") rest.onKeyDown(event);
    if (event.key === "Enter") {
      onChange?.({ type: "submit", payload: { value: event.currentTarget.value } });
    }
  };

  return (
    <label className={sdClass("sd-input", className)}>
      {settings.label && (
        <span className="sd-input__label">{settings.label}</span>
      )}
      <input
        {...rest}
        type={settings.type}
        name={settings.name}
        defaultValue={value}
        placeholder={settings.placeholder}
        disabled={settings.disabled}
        aria-invalid={settings.invalid || undefined}
        className={sdClass("sd-input__field", settings.invalid && "sd-input__field--invalid")}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      {children}
    </label>
  );
};

export default SdInput;

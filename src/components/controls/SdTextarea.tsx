import { type ChangeEvent, useId } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdTextareaConfig } from "../../models/sd-textarea";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdTextareaProps extends SdComponentProps<string, SdTextareaConfig> {
}

const DEFAULT_CONFIG: SdTextareaConfig = {};

const SdTextarea = (props: SdTextareaProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  const id = useId();
  useSdEventIn(eventIn, onChange);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.({ type: "change", payload: { value: event.target.value } });
  };

  return (
    <div className={sdClass("sd-textarea-wrapper", className)}>
      {settings.label && (
        <label htmlFor={id} className="sd-textarea__label">
          {settings.label}
        </label>
      )}
      <textarea
        {...rest}
        id={typeof rest.id === "string" ? rest.id : id}
        aria-label={settings.label}
        value={value ?? ""}
        rows={settings.rows}
        disabled={settings.disabled}
        className="sd-textarea"
        onChange={handleChange}
      />
      {children}
    </div>
  );
};

export default SdTextarea;

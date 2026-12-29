import { type MouseEvent } from "react";
import type { SdBreadcrumbConfig, SdBreadcrumbItem, SdBreadcrumbValue } from "../../models/sd-breadcrumb";
import type { SdComponentProps } from "../../models/sd-component-props";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdBreadcrumbProps extends SdComponentProps<
  SdBreadcrumbValue,
  SdBreadcrumbConfig
> {
}

const DEFAULT_CONFIG: SdBreadcrumbConfig = {};

const SdBreadcrumb = (props: SdBreadcrumbProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  const items = Array.isArray(value) ? value : [];

  const handleSelect = (item: SdBreadcrumbItem) => {
    settings.onSelect?.(item);
    onChange?.({ type: "select", payload: { item } });
  };

  return (
    <nav
      {...rest}
      aria-label={typeof rest["aria-label"] === "string" ? rest["aria-label"] : "Breadcrumb"}
      className={sdClass("sd-breadcrumb", className)}
      onClick={(event: MouseEvent<HTMLElement>) => {
        if (typeof rest.onClick === "function") rest.onClick(event);
      }}
    >
      {items.map((item, index) => (
        <span key={item.id} className="sd-breadcrumb__item">
          <span className="sd-breadcrumb__link" onClick={() => handleSelect(item)}>
            {item.label}
          </span>
          {index < items.length - 1 && (
            <span className="sd-breadcrumb__separator">/</span>
          )}
        </span>
      ))}
      {children}
    </nav>
  );
};

export default SdBreadcrumb;

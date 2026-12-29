import type { ReactNode } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import type { SdPageHeaderConfig } from "../../models/sd-page-header";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdPageHeaderProps extends SdComponentProps<
  ReactNode,
  SdPageHeaderConfig
> {
}

const DEFAULT_CONFIG: SdPageHeaderConfig = {};

const SdPageHeader = (props: SdPageHeaderProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  const settings = { ...DEFAULT_CONFIG, ...config };
  useSdEventIn(eventIn, onChange);

  return (
    <header {...rest} className={sdClass("sd-page-header", className)}>
      <h1 className="sd-page-header__title">{value}</h1>
      {settings.subtitle && (
        <div className="sd-page-header__subtitle">{settings.subtitle}</div>
      )}
      {children}
    </header>
  );
};

export default SdPageHeader;

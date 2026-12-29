import type { ReactNode } from "react";
import type { SdComponentProps } from "../../models/sd-component-props";
import { sdClass } from "../sd-variants";
import { useSdEventIn } from "../use-sd-event";

interface SdPaneProps extends SdComponentProps<unknown> {
}

const SdPane = (props: SdPaneProps) => {
  const { value, config, eventIn, onChange, children, className, ...rest } =
    props;
  useSdEventIn(eventIn, onChange);

  return (
    <div {...rest} className={sdClass("sd-pane", className)}>
      {value as ReactNode}
      {children}
    </div>
  );
};

export default SdPane;

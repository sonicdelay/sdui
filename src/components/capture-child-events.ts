import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode
} from "react";
import type { SdComponentEvent } from "../models/sd-component-event";

export function captureSdChildEvents(
  children: ReactNode,
  onChildEvent: (event: SdComponentEvent) => void
): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    const childOnChange = (child.props as { onChange?: unknown }).onChange;
    if (typeof childOnChange !== "function") return child;
    return cloneElement(
      child as ReactElement<{ onChange?: (event: SdComponentEvent) => void }>,
      {
        onChange: (event: SdComponentEvent) => {
          childOnChange(event);
          onChildEvent(event);
        }
      }
    );
  });
}

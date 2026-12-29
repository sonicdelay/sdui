import type { HTMLAttributes, ReactNode } from "react";
import type { SdComponentEvent } from "./sd-component-event";

type SdDomProps = Omit<
  HTMLAttributes<HTMLElement>,
  "onChange" | "children" | "className"
>;

export interface SdComponentProps<
  TValue = unknown,
  TConfig = unknown,
  TEvent extends SdComponentEvent = SdComponentEvent,
  TChildren = ReactNode,
  TClassname extends string = string
> extends SdDomProps {
  value?: TValue | undefined;
  config?: TConfig | undefined;
  onChange?: ((event: TEvent) => void) | undefined;
  eventIn?: TEvent | undefined;
  children?: TChildren | undefined;
  className?: TClassname | undefined;
}

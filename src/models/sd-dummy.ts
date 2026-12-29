import type { SdComponentEvent } from "./sd-component-event";

export type SdDummyValue = string | Record<string, unknown> | unknown[];
export type SdDummyAction = (event: SdComponentEvent) => void;

export interface SdDummyConfig {
  title?: string;
  actions?: Record<string, SdDummyAction>;
  [key: string]: unknown;
}

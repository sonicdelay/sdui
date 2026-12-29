export type SdCounterEventType = "increment" | "decrement" | "reset";

export interface SdCounterConfig {
  step?: number;
  min?: number;
  max?: number;
  label?: string;
  [key: string]: unknown;
}

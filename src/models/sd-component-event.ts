export interface SdComponentEvent {
  type: string;
  payload?: unknown;
  [key: string]: unknown;
}

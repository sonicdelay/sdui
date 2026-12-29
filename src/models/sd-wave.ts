export type SdWaveSource =
  | "sin"
  | "cos"
  | "tan"
  | "saw"
  | "triangle"
  | "square"
  | "noise"
  | "percent"
  | "time";

export type SdWaveData = number | Partial<Record<SdWaveSource, number>>;

export interface SdWaveConfig {
  title?: string;
  source?: SdWaveSource;
}

export interface SdWaveBarConfig {
  title?: string;
  source?: SdWaveSource;
}

export interface SdWaveValueConfig {
  title?: string;
  source?: SdWaveSource;
}

import type { SdIconName } from "./sd-icon";

export interface SdIconButtonConfig {
  title?: string;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  disabled?: boolean;
}

export type SdIconButtonValue = SdIconName;

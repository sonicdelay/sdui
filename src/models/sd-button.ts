export type SdButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface SdButtonConfig {
  variant?: SdButtonVariant;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: string;
  [key: string]: unknown;
}

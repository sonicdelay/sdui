export type SdBadgeTone = "neutral" | "success" | "warning" | "danger";

export interface SdBadgeConfig {
  tone?: SdBadgeTone;
  [key: string]: unknown;
}

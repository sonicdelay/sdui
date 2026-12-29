export type SdTextTag = "p" | "span" | "h1" | "h2" | "h3" | "h4";
export type SdTextTone = "default" | "muted" | "success" | "warning" | "danger";

export interface SdTextConfig {
  tag?: SdTextTag;
  tone?: SdTextTone;
  [key: string]: unknown;
}

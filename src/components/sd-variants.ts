import type { SdBadgeTone } from "../models/sd-badge";
import type { SdButtonVariant } from "../models/sd-button";
import type { SdTextTone } from "../models/sd-text";

export const sdClass = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(" ");

export const SD_BUTTON_VARIANTS: Record<SdButtonVariant, string> = {
  primary: "sd-button--primary",
  secondary: "sd-button--secondary",
  ghost: "sd-button--ghost",
  danger: "sd-button--danger"
};

export const SD_TEXT_TONES: Record<SdTextTone, string> = {
  default: "sd-text--default",
  muted: "sd-text--muted",
  success: "sd-text--success",
  warning: "sd-text--warning",
  danger: "sd-text--danger"
};

export const SD_BADGE_TONES: Record<SdBadgeTone, string> = {
  neutral: "sd-badge--neutral",
  success: "sd-badge--success",
  warning: "sd-badge--warning",
  danger: "sd-badge--danger"
};

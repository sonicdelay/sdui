export type SdInputType = "text" | "email" | "password" | "search" | "number";

export interface SdInputConfig {
  label?: string;
  placeholder?: string;
  type?: SdInputType;
  name?: string;
  disabled?: boolean;
  invalid?: boolean;
  [key: string]: unknown;
}

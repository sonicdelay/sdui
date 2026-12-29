export interface SdSplitHandleConfig {
  label?: string;
  sign?: 1 | -1;
  orientation?: "vertical" | "horizontal";
  onResize?: (delta: number, sign: 1 | -1) => void;
  onReset?: () => void;
}

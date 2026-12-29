export interface SdD3GraphPoint {
  x: number;
  y: number;
}

export interface SdD3GraphValue {
  points: SdD3GraphPoint[];
}

export type SdD3GraphData = SdD3GraphValue | SdD3GraphPoint[];

export interface SdD3GraphConfig {
  title?: string;
  width?: number;
  height?: number;
  xDomain?: [number, number];
  yDomain?: [number, number];
  r?: number;
  fill?: string;
  opacity?: number;
  xLabel?: string;
  yLabel?: string;
  scaleExtent?: [number, number];
}

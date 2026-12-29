import type { ElementType } from "react";
import SdCounter from "./container/SdCounter";
import SdDirectory from "./container/SdDirectory";
import SdPane from "./container/SdPane";
import SdApplication from "./controls/SdApplication";
import SdBadge from "./controls/SdBadge";
import SdBreadcrumb from "./controls/SdBreadcrumb";
import SdButton from "./controls/SdButton";
import SdCard from "./controls/SdCard";
import SdCheckbox from "./controls/SdCheckbox";
import SdD3Graph from "./controls/SdD3Graph";
import SdDummy from "./controls/SdDummy";
import SdGauge from "./controls/SdGauge";
import SdIconButton from "./controls/SdIconButton";
import SdInput from "./controls/SdInput";
import SdKpi from "./controls/SdKpi";
import SdPageHeader from "./controls/SdPageHeader";
import SdSelect from "./controls/SdSelect";
import SdSplitHandle from "./controls/SdSplitHandle";
import SdText from "./controls/SdText";
import SdTextarea from "./controls/SdTextarea";
import SdToast from "./controls/SdToast";
import SdTree from "./controls/SdTree";
import SdWave from "./controls/SdWave";
import SdWaveBar from "./controls/SdWaveBar";
import SdWaveValue from "./controls/SdWaveValue";

export type SdComponentKind = "controls" | "container";
export interface SdRegistryEntry {
  component: ElementType;
  kind: SdComponentKind;
}

export const controlsComponents: Record<string, ElementType> = {
  SdApplication,
  SdBadge,
  SdBreadcrumb,
  SdButton,
  SdCard,
  SdCheckbox,
  SdD3Graph,
  SdDummy,
  SdGauge,
  SdIconButton,
  SdInput,
  SdKpi,
  SdPageHeader,
  SdSelect,
  SdSplitHandle,
  SdText,
  SdTextarea,
  SdToast,
  SdTree,
  SdWave,
  SdWaveBar,
  SdWaveValue
};

export const containerComponents: Record<string, ElementType> = {
  SdCounter,
  SdDirectory,
  SdPane
};

export const components: Record<string, ElementType> = {
  ...controlsComponents,
  ...containerComponents
};

export const registry: Record<string, SdRegistryEntry> = Object.fromEntries(
  Object.entries(components).map(([name, component]) => [
    name,
    { component, kind: name in controlsComponents ? "controls" : "container" }
  ])
);

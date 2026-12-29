import type { CSSProperties, DragEvent, MouseEvent, ReactNode } from "react";

export interface SdTreeItem {
  id?: string | number;
  title?: string;
  children?: SdTreeItem | (SdTreeItem | string)[] | string;
  [key: string]: unknown;
}

export interface SdTreeItemState {
  key: string;
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
  selected: boolean;
  toggle: () => void;
  select: () => void;
}

export type SdTreeItemTemplate = (
  item: SdTreeItem,
  state: SdTreeItemState
) => ReactNode;

export type SdTreeDropPosition = "before" | "after" | "inside";

export interface SdTreeDropTarget {
  parentKey: string;
  index: number;
}

export interface SdTreeItemElementProps {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  draggable?: boolean;
  onDragStart?: (e: DragEvent<HTMLElement>) => void;
  onDragEnd?: (e: DragEvent<HTMLElement>) => void;
  onDragEnter?: (e: DragEvent<HTMLElement>) => void;
  onDragOver?: (e: DragEvent<HTMLElement>) => void;
  onDragLeave?: (e: DragEvent<HTMLElement>) => void;
  onDrop?: (e: DragEvent<HTMLElement>) => void;
}

export interface SdTreeConfig {
  renderIcon?: (item: SdTreeItem, state: SdTreeItemState) => ReactNode;
  selectedId?: string;
  onSelect?: (item: SdTreeItem, key: string) => void;
  defaultExpandedIds?: string[];
  onMove?: (dragKey: string, target: SdTreeDropTarget) => void;
  onDropExternal?: (componentType: string, target: SdTreeDropTarget) => void;
  canDropInside?: (item: SdTreeItem) => boolean;
}

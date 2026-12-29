export interface SdDirectoryItem {
  id: string;
  title: string;
  subtitle?: string;
}

export interface SdDirectoryService {
  load(): Promise<SdDirectoryItem[]>;
}

export interface SdDirectoryConfig {
  title?: string;
  emptyMessage?: string;
  service?: SdDirectoryService;
  [key: string]: unknown;
}

export type SdDirectoryStatus = "idle" | "loading" | "ready" | "error";

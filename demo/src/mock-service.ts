import type { SdDirectoryItem, SdDirectoryService } from "@sonicdelay/sdui";

const ENTRIES: SdDirectoryItem[] = [
  { id: "alpha", title: "Alpha", subtitle: "First entry" },
  { id: "beta", title: "Beta", subtitle: "Second entry" },
  { id: "gamma", title: "Gamma" }
];

export const createMockService = (): SdDirectoryService => ({
  load: async () => {
    await Promise.resolve();
    return ENTRIES;
  }
});

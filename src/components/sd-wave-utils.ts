export const sdWaveNumber = (value: unknown, source: string): number => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (value && typeof value === "object" && source in value) {
    const raw = (value as Record<string, unknown>)[source];
    if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  }
  return 0;
};

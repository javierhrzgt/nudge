export function toEstMinutes(value: number | string): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

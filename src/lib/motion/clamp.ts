export function clamp(val: number, min: number = 0, max: number = 1): number {
  return Math.min(Math.max(val, min), max);
}

export function interpolate(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

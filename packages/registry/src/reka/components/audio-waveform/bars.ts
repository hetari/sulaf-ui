/** The loudest peak between two places in the list, so a short hit never drops out. */
export function peakBetween(peaks: ArrayLike<number>, from: number, to: number): number {
  const start = Math.max(0, Math.floor(from));
  const end = Math.min(peaks.length, Math.max(start + 1, Math.ceil(to)));
  let top = 0;
  for (let i = start; i < end; i++) top = Math.max(top, peaks[i]!);
  return top;
}

/** An SVG path of `count` bars in a `count` by 100 box. */
export function barsPath(peaks: ArrayLike<number>, count: number): string {
  if (!peaks.length) return "";
  const step = peaks.length / count;
  let path = "";
  for (let i = 0; i < count; i++) {
    const height = Math.max(3, peakBetween(peaks, i * step, (i + 1) * step) * 100);
    path += `M${i} ${50 - height / 2}h.66v${height}h-.66z`;
  }
  return path;
}

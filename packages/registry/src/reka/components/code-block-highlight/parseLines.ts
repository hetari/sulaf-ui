/** The line numbers in `3`, `[2, 5]` or `"2,4-6"`. A part that is not a number marks nothing. */
export function parseLines(lines: number | number[] | string | undefined): Set<number> {
  if (lines === undefined) return new Set();
  if (typeof lines !== "string") return new Set([lines].flat());

  const marked = new Set<number>();
  for (const part of lines.split(",")) {
    const [start, end = start] = part.split("-").map((value) => Number.parseInt(value, 10));
    for (let line = start!; line <= end!; line++) marked.add(line);
  }
  return marked;
}

import type { HeatmapCellProp } from "./types";

// English on the server and in the browser, like the rest of the text. Each formatter is made
// once, because that is the slow part of formatting a date.
const dateLabelFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short" });
const weekdayFormat = new Intl.DateTimeFormat("en-US", { weekday: "short" });

/** `YYYY-MM-DD` in local time. */
function toKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, "0")}`;
}

/**
 * One cell for each day, from the Sunday of the first week up to `endDate`. The days before
 * `startDate` only fill that week, so they have no contributions.
 */
export function createHeatmapCells(options: {
  startDate: Date;
  endDate: Date;
  data: Record<string, number>;
  thresholds: number[];
}): HeatmapCellProp[] {
  const { startDate, endDate, data, thresholds } = options;
  const cells: HeatmapCellProp[] = [];
  const day = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate() - startDate.getDay(),
  );
  const end = new Date(endDate).setHours(23, 59, 59, 999);
  const startKey = toKey(startDate);

  for (let i = 0; day.getTime() <= end; i++, day.setDate(day.getDate() + 1)) {
    const key = toKey(day);
    const contributions = key < startKey ? 0 : data[key] || 0;

    cells.push({
      key,
      date: new Date(day),
      row: day.getDay(),
      col: Math.floor(i / 7),
      contributions,
      level: Math.max(thresholds.filter((min) => contributions >= min).length - 1, 0),
      dateLabel: dateLabelFormat.format(day),
      weekdayLabel: weekdayFormat.format(day),
    });
  }

  return cells;
}

/** Cells as `[row][col]`, one row for each weekday. */
export function groupCellsByRow(cells: HeatmapCellProp[]): HeatmapCellProp[][] {
  return Array.from({ length: 7 }, (_, row) => cells.filter((cell) => cell.row === row));
}

/** For each column, the month name if a new month starts there. */
export function getMonthMarkers(cells: HeatmapCellProp[]): (string | null)[] {
  const cols = (cells.at(-1)?.col ?? -1) + 1;
  const labels: (string | null)[] = Array.from({ length: cols }, () => null);
  let lastMonth = -1;

  for (const cell of cells) {
    if (cell.row !== 0 || cell.date.getMonth() === lastMonth) continue;
    lastMonth = cell.date.getMonth();
    labels[cell.col] = monthFormat.format(cell.date);
  }
  // A few days of the month before the range would print over the next label.
  if (labels[1] || labels[2]) labels[0] = null;

  return labels;
}

/** Levels after the end of the palette use its last class. */
export function getPaletteColor(palette: string[], level: number): string | undefined {
  return palette[Math.min(level, palette.length - 1)];
}

export function formatContributions(count: number): string {
  return `${count} ${count === 1 ? "contribution" : "contributions"}`;
}

/**
 * Classes for the animation that the shadcn-vue tooltip already has. It grows from its trigger
 * and leaves faster. With reduced motion only the fade stays.
 */
export function getTooltipMotion(animated: boolean) {
  return animated
    ? "origin-(--reka-tooltip-content-transform-origin) data-[state=closed]:animation-duration-100 motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]!"
    : "animate-none!";
}

/**
 * Classes that draw the grid from the first week to the last when it appears. The grid moves as
 * one element, because a year has too many cells to animate each one. It is CSS, so it also plays
 * on a page from the server. The clip stays 1rem outside the grid and does not cut focus rings.
 */
export function getRevealMotion(animated: boolean) {
  return (
    animated &&
    "[clip-path:inset(-1rem)] starting:opacity-0 ltr:starting:[clip-path:inset(-1rem_100%_-1rem_-1rem)] rtl:starting:[clip-path:inset(-1rem_-1rem_-1rem_100%)] motion-safe:[transition:clip-path_500ms_cubic-bezier(0.16,1,0.3,1),opacity_200ms_cubic-bezier(0.16,1,0.3,1)] motion-reduce:[transition:opacity_200ms_cubic-bezier(0.16,1,0.3,1)]"
  );
}

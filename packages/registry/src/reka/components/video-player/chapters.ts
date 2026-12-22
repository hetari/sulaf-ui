import type { VideoPlayerChapter } from "./types";

/** The index of the chapter that plays at `time`, or -1 before the first one. */
export function chapterAt(chapters: readonly VideoPlayerChapter[], time: number): number {
  for (let index = chapters.length - 1; index >= 0; index--) {
    if (time >= chapters[index]!.startTime) return index;
  }
  return -1;
}

/** The speeds of the menu and of the `<` and `>` keys. */
export const RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

import { describe, expect, it } from "vitest";

import { chapterAt } from "./chapters";

const chapters = [
  { startTime: 2, endTime: 10, text: "One" },
  { startTime: 10, endTime: 20, text: "Two" },
];

describe("chapterAt", () => {
  it("finds the chapter that plays", () => {
    expect(chapterAt([], 5)).toBe(-1);
    expect(chapterAt(chapters, 1)).toBe(-1);
    expect(chapterAt(chapters, 10)).toBe(1);
    expect(chapterAt(chapters, 99)).toBe(1);
  });
});

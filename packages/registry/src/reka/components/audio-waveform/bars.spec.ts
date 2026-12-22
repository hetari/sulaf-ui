import { describe, expect, it } from "vitest";

import { barsPath, peakBetween } from "./bars";

describe("waveform bars", () => {
  it("keeps the loudest peak of a range", () => {
    expect(peakBetween([0.1, 0.9, 0.2], 0, 3)).toBe(0.9);
    expect(peakBetween([0.1, 0.9, 0.2], 2, 2)).toBe(0.2);
  });

  it("draws one bar for each step", () => {
    expect(barsPath([1, 0, 1, 0], 2).split("M")).toHaveLength(3);
    expect(barsPath([], 4)).toBe("");
  });
});

import { describe, expect, it } from "vitest";

import { formatTime, spokenTime } from "./format";

describe("formatTime", () => {
  it.each([
    [0, "0:00"],
    [-5, "0:00"],
    [Number.NaN, "0:00"],
    [Number.POSITIVE_INFINITY, "0:00"],
    [75, "1:15"],
    [3599, "59:59"],
    [3600, "1:00:00"],
    [3725, "1:02:05"],
  ])("writes %s as %s", (seconds, text) => {
    expect(formatTime(seconds)).toBe(text);
  });
});

describe("spokenTime", () => {
  it.each([
    [0, "0 seconds"],
    [1, "1 second"],
    [61, "1 minute 1 second"],
    [252, "4 minutes 12 seconds"],
    [3600, "1 hour"],
  ])("says %s as %s", (seconds, text) => {
    expect(spokenTime(seconds)).toBe(text);
  });
});

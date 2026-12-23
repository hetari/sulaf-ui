import { describe, expect, it } from "vitest";

import { formatAudioTime, seekValueText, spokenAudioTime } from "./format";

describe("audio time", () => {
  it("formats seconds as a clock", () => {
    expect(formatAudioTime(75)).toBe("1:15");
    expect(formatAudioTime(3725)).toBe("1:02:05");
    expect(formatAudioTime(Number.NaN)).toBe("0:00");
  });

  it("says the time in words", () => {
    expect(spokenAudioTime(0)).toBe("0 seconds");
    expect(spokenAudioTime(61)).toBe("1 minute 1 second");
    expect(spokenAudioTime(3600)).toBe("1 hour");
  });
});

describe("seekValueText", () => {
  it("adds the marker that holds the time", () => {
    const markers = [
      { start: 0, title: "Intro" },
      { start: 60, title: "Verse" },
    ];
    expect(seekValueText(60, 180, [])).toBe("1 minute of 3 minutes");
    expect(seekValueText(59, 180, markers)).toBe("59 seconds of 3 minutes, Intro");
    expect(seekValueText(60, 180, markers)).toBe("1 minute of 3 minutes, Verse");
  });
});

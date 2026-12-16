import { describe, expect, it } from "vitest";

import { parsePairs } from "./parse";

describe("parsePairs", () => {
  it("reads =, colon and tab separated lines", () => {
    expect(parsePairs("A=1\nB: 2\nC\t3")).toEqual([
      { key: "A", value: "1" },
      { key: "B", value: "2" },
      { key: "C", value: "3" },
    ]);
  });

  it("keeps = and : inside the value", () => {
    expect(parsePairs("URL=postgresql://localhost:5432/db?a=b")).toEqual([
      { key: "URL", value: "postgresql://localhost:5432/db?a=b" },
    ]);
  });

  it("skips comments, blank lines and lines without a separator", () => {
    expect(parsePairs("# note\n\nplain\nexport A=1")).toEqual([{ key: "A", value: "1" }]);
  });

  it("strips quotes only when asked", () => {
    expect(parsePairs(`A="x y"`)).toEqual([{ key: "A", value: "x y" }]);
    expect(parsePairs(`A="x y"`, { stripQuotes: false })).toEqual([{ key: "A", value: `"x y"` }]);
  });
});

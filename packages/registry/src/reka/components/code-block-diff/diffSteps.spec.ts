import { describe, expect, it } from "vitest";

import { diffSteps } from "./diffSteps";

describe("diffSteps", () => {
  it("marks no line of the first step", () => {
    expect(diffSteps(["a\nb\n"])).toEqual([
      [
        { id: 0, type: "default", index: 0 },
        { id: 1, type: "default", index: 1 },
      ],
    ]);
  });

  it("puts the removed line before the added one", () => {
    const [, rows] = diffSteps(["a\nb\nc", "a\nB\nc"]);
    expect(rows).toEqual([
      { id: 0, type: "default", index: 0 },
      { id: 1, type: "removed", index: 1 },
      { id: 3, type: "added", index: 1 },
      { id: 2, type: "default", index: 2 },
    ]);
  });

  it("keeps the id of a line through the steps, and drops a removed line after its step", () => {
    const [, second, third] = diffSteps(["a\nb", "a\nc", "x\na\nc"]);
    expect(second!.find((row) => row.type === "added")!.id).toBe(2);
    expect(third).toEqual([
      { id: 3, type: "added", index: 0 },
      { id: 0, type: "default", index: 1 },
      { id: 2, type: "default", index: 2 },
    ]);
  });
});

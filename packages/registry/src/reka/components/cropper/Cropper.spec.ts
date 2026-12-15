import { describe, expect, it } from "vitest";

import { constrainRect, resizeRect } from "./geometry";

const bounds = { x: 0, y: 0, width: 400, height: 200 };
const limits = { minWidth: 40, minHeight: 40, maxWidth: Infinity, maxHeight: Infinity };
const rect = { x: 100, y: 50, width: 100, height: 100 };

describe("Cropper geometry", () => {
  it("keeps the opposite corner still", () => {
    expect(resizeRect(rect, "top-left", { x: 80, y: 30 }, bounds, limits)).toEqual({
      x: 80,
      y: 30,
      width: 120,
      height: 120,
    });
  });

  it("keeps the ratio and stays in the bounds", () => {
    const square = { ...limits, aspectRatio: 1 };
    expect(resizeRect(rect, "bottom-right", { x: 390, y: 150 }, bounds, square)).toEqual({
      x: 100,
      y: 50,
      width: 150,
      height: 150,
    });
  });

  it("moves a rect back inside", () => {
    expect(constrainRect({ ...rect, x: 390 }, bounds, limits).x).toBe(300);
  });
});

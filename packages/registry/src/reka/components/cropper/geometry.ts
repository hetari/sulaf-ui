import type { HandlePosition, Point, Rect, Size } from "./types";

export type Limits = {
  aspectRatio?: number;
  minWidth: number;
  minHeight: number;
  maxWidth: number;
  maxHeight: number;
};

// The minimum gives way when there is less room than it asks for.
export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** Size of the box around a box that is turned by `degrees`. */
export function rotatedSize({ width, height }: Size, degrees: number): Size {
  const radians = (degrees * Math.PI) / 180;
  const cos = Math.abs(Math.cos(radians));
  const sin = Math.abs(Math.sin(radians));
  return { width: width * cos + height * sin, height: width * sin + height * cos };
}

export function rotatePoint({ x, y }: Point, degrees: number): Point {
  const radians = (degrees * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return { x: x * cos - y * sin, y: x * sin + y * cos };
}

/** Degrees from one angle to another, the short way around. From -180 up to 180. */
export function shortestTurn(from: number, to: number) {
  return ((((to - from + 180) % 360) + 360) % 360) - 180;
}

export function centeredRect(area: Size, size: Size): Rect {
  return { ...size, x: (area.width - size.width) / 2, y: (area.height - size.height) / 2 };
}

/** The largest size with this ratio that fits in `area`. */
export function fitSize({ width, height }: Size, aspectRatio?: number): Size {
  if (!aspectRatio) return { width, height };
  const fitted = Math.min(width, height * aspectRatio);
  return { width: fitted, height: fitted / aspectRatio };
}

function limitSize({ width, height }: Size, limits: Limits, room: Size): Size {
  const { aspectRatio, minWidth, minHeight, maxWidth, maxHeight } = limits;
  if (!aspectRatio) {
    return {
      width: clamp(width, minWidth, Math.min(maxWidth, room.width)),
      height: clamp(height, minHeight, Math.min(maxHeight, room.height)),
    };
  }
  const limited = clamp(
    width,
    Math.max(minWidth, minHeight * aspectRatio),
    Math.min(maxWidth, maxHeight * aspectRatio, room.width, room.height * aspectRatio),
  );
  return { width: limited, height: limited / aspectRatio };
}

/** Applies the limits to a rect and moves it inside `bounds`. */
export function constrainRect(rect: Rect, bounds: Rect, limits: Limits): Rect {
  const { width, height } = limitSize(rect, limits, bounds);
  return {
    width,
    height,
    x: clamp(rect.x, bounds.x, bounds.x + bounds.width - width),
    y: clamp(rect.y, bounds.y, bounds.y + bounds.height - height),
  };
}

export function handlePoint({ x, y, width, height }: Rect, handle: HandlePosition): Point {
  return {
    x: x + (handle.includes("left") ? 0 : handle.includes("right") ? width : width / 2),
    y: y + (handle.includes("top") ? 0 : handle.includes("bottom") ? height : height / 2),
  };
}

/** Drags one handle to `point`. The opposite side or corner stays where it is. */
export function resizeRect(
  rect: Rect,
  handle: HandlePosition,
  point: Point,
  bounds: Rect,
  limits: Limits,
): Rect {
  const dx = handle.includes("right") ? 1 : handle.includes("left") ? -1 : 0;
  const dy = handle.includes("bottom") ? 1 : handle.includes("top") ? -1 : 0;
  // The fixed point. It is the center on an axis that the handle does not move.
  const anchor = {
    x: rect.x + (rect.width * (1 - dx)) / 2,
    y: rect.y + (rect.height * (1 - dy)) / 2,
  };
  const roomAt = (direction: number, at: number, start: number, length: number) => {
    if (direction > 0) return start + length - at;
    if (direction < 0) return at - start;
    return 2 * Math.min(at - start, start + length - at);
  };

  const size = {
    width: dx ? dx * (point.x - anchor.x) : rect.width,
    height: dy ? dy * (point.y - anchor.y) : rect.height,
  };
  const { aspectRatio } = limits;
  if (aspectRatio) {
    // The side that changed the most leads the other one.
    const widthLeads =
      !dy ||
      (dx !== 0 &&
        Math.abs(size.width - rect.width) >= Math.abs(size.height - rect.height) * aspectRatio);
    if (widthLeads) size.height = size.width / aspectRatio;
    else size.width = size.height * aspectRatio;
  }

  const { width, height } = limitSize(size, limits, {
    width: roomAt(dx, anchor.x, bounds.x, bounds.width),
    height: roomAt(dy, anchor.y, bounds.y, bounds.height),
  });
  return {
    width,
    height,
    x: anchor.x - (width * (1 - dx)) / 2,
    y: anchor.y - (height * (1 - dy)) / 2,
  };
}

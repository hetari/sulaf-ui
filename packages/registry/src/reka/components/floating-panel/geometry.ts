import type { FloatingPanelEdge, FloatingPanelRect, FloatingPanelSize } from "./types";

export interface Limits {
  viewport: FloatingPanelSize;
  min: FloatingPanelSize;
  max?: FloatingPanelSize;
  allowOverflow: boolean;
}

/** Part of an overflowing panel that stays on screen, so it can be dragged back. */
const REACH = 48;

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

/** Keeps a rect inside its size limits and the viewport. */
export function fitRect(rect: FloatingPanelRect, limits: Limits): FloatingPanelRect {
  const { viewport, min, max, allowOverflow } = limits;
  // A small screen wins over `min`.
  const width = Math.min(
    clamp(rect.width, min.width, max?.width ?? viewport.width),
    viewport.width,
  );
  const height = Math.min(
    clamp(rect.height, min.height, max?.height ?? viewport.height),
    viewport.height,
  );
  const x = allowOverflow
    ? clamp(rect.x, REACH - width, viewport.width - REACH)
    : clamp(rect.x, 0, viewport.width - width);
  const y = allowOverflow
    ? clamp(rect.y, 0, viewport.height - REACH)
    : clamp(rect.y, 0, viewport.height - height);
  return { x, y, width, height };
}

/** Moves the sides named by `edge`. The opposite sides stay where they are. */
export function resizeRect(
  start: FloatingPanelRect,
  edge: FloatingPanelEdge,
  dx: number,
  dy: number,
  limits: Limits,
): FloatingPanelRect {
  const { viewport, min, max, allowOverflow } = limits;
  let { x, y, width, height } = start;

  if (edge.includes("e")) {
    const room = allowOverflow ? Infinity : viewport.width - x;
    width = clamp(width + dx, min.width, Math.min(max?.width ?? Infinity, room));
  }
  if (edge.includes("s")) {
    const room = allowOverflow ? Infinity : viewport.height - y;
    height = clamp(height + dy, min.height, Math.min(max?.height ?? Infinity, room));
  }
  if (edge.includes("w")) {
    const right = x + width;
    const room = allowOverflow ? Infinity : right;
    width = clamp(width - dx, min.width, Math.min(max?.width ?? Infinity, room));
    x = right - width;
  }
  if (edge.includes("n")) {
    const bottom = y + height;
    // The header never goes above the viewport, or it cannot be grabbed again.
    height = clamp(height - dy, min.height, Math.min(max?.height ?? Infinity, bottom));
    y = bottom - height;
  }
  return { x, y, width, height };
}

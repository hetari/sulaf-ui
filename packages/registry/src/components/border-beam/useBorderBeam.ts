import { type Color, colorToString } from "reka-ui";

import type {
  BorderBeamColor,
  BorderBeamColorMode,
  BorderBeamColorStops,
  BorderBeamThemeColors,
} from "./types";

function toCssColor(color: string | Color): string {
  return typeof color === "string" ? color : colorToString(color);
}

export const DEFAULT_BEAM_COLOR = "#41b883";

export function isBorderBeamThemeColors(
  color: BorderBeamColor | undefined,
): color is BorderBeamThemeColors {
  return typeof color === "object" && ("light" in color || "dark" in color);
}

export function buildBorderBeamGradient(
  colors: BorderBeamColorStops,
  length: number,
  mode?: BorderBeamColorMode,
  lengthEnd?: number,
): string {
  const angle = "var(--border-beam-angle)";
  const stops = [colors].flat().map(toCssColor);

  if (stops.length < 2) {
    const color = stops[0] ?? DEFAULT_BEAM_COLOR;
    return `conic-gradient(from ${angle}, transparent, ${color} ${length}%, transparent calc(${length}% * 1.2))`;
  }

  if (mode === "spectrum" || (mode !== "comet" && stops.length >= 3)) {
    return `conic-gradient(from ${angle}, ${[...stops, stops[0]].join(", ")})`;
  }

  const tail = lengthEnd ?? Math.min(length + 6 * (stops.length - 1), 100);
  const step = Math.max(tail - length, 1) / (stops.length - 1);

  const painted = stops.map((color, index) => {
    const at = index === 0 ? length : Math.min(length + step * index, 100);
    return `${color} ${at}%`;
  });

  return `conic-gradient(from ${angle}, transparent, ${painted.join(", ")}, transparent calc(${tail}% * 1.2))`;
}

import { type Color, colorToString } from "reka-ui";

import type { BorderBeamColor, BorderBeamColorStops, BorderBeamThemeColors } from "./types";

function toCssColor(color: string | Color): string {
  return typeof color === "string" ? color : colorToString(color);
}

export const DEFAULT_BEAM_COLOR = "#41b883";

export function isBorderBeamThemeColors(
  color: BorderBeamColor | undefined,
): color is BorderBeamThemeColors {
  return (
    color !== undefined &&
    typeof color === "object" &&
    !Array.isArray(color) &&
    ("light" in color || "dark" in color)
  );
}

export function buildBorderBeamGradient(
  colors: BorderBeamColorStops,
  length: number,
  mode?: "comet" | "spectrum",
  lengthEnd?: number,
): string {
  const angle = "var(--border-beam-angle)";
  const stops = Array.isArray(colors) ? colors.map(toCssColor) : toCssColor(colors);

  if (typeof stops === "string") {
    return `conic-gradient(from ${angle}, transparent, ${stops} ${length}%, transparent calc(${length}% * 1.2))`;
  }

  if (stops.length === 0) {
    return buildBorderBeamGradient(DEFAULT_BEAM_COLOR, length);
  }

  if (stops.length === 1) {
    return buildBorderBeamGradient(stops[0]!, length);
  }

  const useSpectrum = mode === "spectrum" || (mode !== "comet" && stops.length >= 3);

  if (useSpectrum) {
    const list = stops.join(", ");
    const closed = `${list}, ${stops[0]}`;
    return `conic-gradient(from ${angle}, ${closed})`;
  }

  const tail = lengthEnd ?? Math.min(length + 6 * Math.max(stops.length - 1, 1), 100);
  const span = Math.max(tail - length, 1);
  const step = stops.length > 1 ? span / (stops.length - 1) : 0;

  const painted = stops.map((color, index) => {
    const at = index === 0 ? length : Math.min(length + step * index, 100);
    return `${color} ${at}%`;
  });

  return `conic-gradient(from ${angle}, transparent, ${painted.join(", ")}, transparent calc(${tail}% * 1.2))`;
}

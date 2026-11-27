import type { HTMLAttributes } from "vue";

export type RevealOn = "hover" | "press";
export type BorderBeamColorMode = "comet" | "spectrum";

/**
 * Shared palette (same in light and dark): one stop, or many for comet / spectrum.
 * Also accepts `var(--token)` so theme tokens can track mode without a `{ light, dark }` object.
 */
export type BorderBeamColorStops = string | string[];

/**
 * Per-scheme palettes on `color`. Resolved from `html.dark` via CSS variables.
 * Omit one side and the other palette is reused for both themes.
 */
export type BorderBeamThemeColors = {
  light?: BorderBeamColorStops;
  dark?: BorderBeamColorStops;
};

/** `string` / `string[]` → one gradient everywhere; `{ light, dark }` → theme-specific beams. */
export type BorderBeamColor = BorderBeamColorStops | BorderBeamThemeColors;

export interface BorderBeamProps {
  color?: BorderBeamColor;
  length?: number;
  /** Furthest comet stop (%) along the arc; defaults to `length + 6` per extra color. */
  lengthEnd?: number;
  thickness?: number;
  speed?: number;
  delay?: number;
  revealOn?: RevealOn;
  reveal?: boolean;
  showOnTouch?: boolean;
  pressScale?: boolean;
  colorMode?: BorderBeamColorMode;
  asChild?: boolean;
  class?: HTMLAttributes["class"];
}

import type { Color, PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type RevealOn = "always" | "hover" | "press";
export type BorderBeamColorMode = "comet" | "spectrum";

/** CSS color string (including `var(--token)`) or a Reka UI `Color`. */
export type BorderBeamColorValue = string | Color;

/**
 * Shared palette (same in light and dark): one stop, or many for comet / spectrum.
 * Also accepts `var(--token)` so theme tokens can track mode without a `{ light, dark }` object.
 */
export type BorderBeamColorStops = BorderBeamColorValue | BorderBeamColorValue[];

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

// `asChild` is left out: Reka would put the ring beside the child, not inside it.
export interface BorderBeamProps extends Pick<PrimitiveProps, "as"> {
  color?: BorderBeamColor;
  length?: number;
  /** Furthest comet stop (%) along the arc; defaults to `length + 6` per extra color. */
  lengthEnd?: number;
  /** @preview min=1 max=5 */
  thickness?: number;
  /** Seconds for one turn. `0` stops the beam. @preview min=0 max=20 step=0.5 */
  duration?: number;
  delay?: number;
  revealOn?: RevealOn;
  showOnTouch?: boolean;
  colorMode?: BorderBeamColorMode;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

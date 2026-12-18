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
  /** One color, a list of colors, or a `{ light, dark }` object. A color is a CSS string or a Reka UI `Color`. `var(--token)` works too. `dark` applies under the `.dark` class. */
  color?: BorderBeamColor;
  /** Position of the first comet color, in percent of the turn. A higher value makes a longer comet. Spectrum ignores it. */
  length?: number;
  /** Position of the last comet color, in percent. Used with two or more colors. Defaults to `length + 6` per extra color, up to 100. */
  lengthEnd?: number;
  /** @preview min=1 max=5 */
  /** Ring thickness in pixels. */
  thickness?: number;
  /** Seconds for one turn. `0` stops the beam. @preview min=0 max=20 step=0.5 */
  duration?: number;
  /** Animation delay in seconds. A negative value starts the turn partway. */
  delay?: number;
  /** With `hover` or `press`, the ring shows only on that action or on keyboard focus inside the root. */
  revealOn?: RevealOn;
  /** With `reveal-on="hover"`, keeps the ring visible on devices that cannot hover. */
  showOnTouch?: boolean;
  /** Gradient layout. If you omit it, three or more colors use spectrum, and fewer use comet. */
  colorMode?: BorderBeamColorMode;
  /** Turns all animation off: the beam stands still, and the ring shows without a fade. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

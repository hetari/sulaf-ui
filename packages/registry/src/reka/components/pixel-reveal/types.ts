import type { HTMLAttributes } from "vue";

import type { SwapProps } from "../swap";

// `asChild` is left out: the component renders its own layers, so there is no one child to merge into.
export type PixelRevealProps = Omit<SwapProps, "animation" | "as" | "asChild"> & {
  /** The element or component to render as. */
  as?: SwapProps["as"];
  /** Squares across. */
  columns?: number;
  /** Squares down. */
  rows?: number;
  /** A CSS color for the squares, such as `var(--chart-1)`. */
  color?: string;
  /** Milliseconds to cover the content. The squares clear a little faster. */
  duration?: number;
  class?: HTMLAttributes["class"];
};

export type PixelRevealEmits = {
  /** The reveal was turned on or off. */
  "update:swapped": [swapped: boolean];
};

export type PixelRevealSlots = {
  /** Shown first. */
  default?: () => unknown;
  /** Shown after the reveal. */
  reveal?: () => unknown;
};

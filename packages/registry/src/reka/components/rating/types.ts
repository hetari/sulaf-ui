import type { RatingRootEmits, RatingRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

// `asChild` is left out: the rating renders its own stars, so it would merge the root into the first one.
export type RatingProps = Omit<RatingRootProps, "asChild" | "orientation"> & {
  /** Which arrow keys move the value. The layout does not change. */
  orientation?: RatingRootProps["orientation"];
  /** The accessible name of each choice. Change it to translate the text. */
  itemLabel?: (value: number, length: number) => string;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type RatingEmits = RatingRootEmits;

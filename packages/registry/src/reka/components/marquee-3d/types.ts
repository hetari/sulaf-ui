import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** `asChild` is left out: the root holds the images beside the slot, so it needs its own element. */
export interface Marquee3DProps extends Pick<PrimitiveProps, "as"> {
  /** Image URLs. They are shared out over the columns in order. */
  images: string[];
  /** Number of columns. @preview min=2 max=8 */
  columns?: number;
  /** Speed in pixels per second. @preview min=10 max=120 step=5 */
  speed?: number;
  /** Space between images, in pixels. @preview min=0 max=48 */
  gap?: number;
  /** How much of the page color covers the images, in percent. It keeps the text on top readable. @preview min=0 max=90 step=5 */
  dim?: number;
  /** Slows the columns to a stop. */
  paused?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

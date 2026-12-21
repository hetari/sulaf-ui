import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type MarqueeOrientation = "horizontal" | "vertical";

// `asChild` is left out: the root renders several copies of the slot, so it needs its own element.
export interface MarqueeProps extends Pick<PrimitiveProps, "as"> {
  /** Direction of the loop. A vertical marquee needs a height, such as `h-64`. */
  orientation?: MarqueeOrientation;
  /** Moves the other way: right or down. */
  reverse?: boolean;
  /** Speed in pixels per second. @preview min=10 max=200 step=5 */
  speed?: number;
  /** Space between items, in pixels. @preview min=0 max=64 */
  gap?: number;
  /** Slows to a stop while the pointer is over the root, or focus is inside it. */
  pauseOnHover?: boolean;
  /** Slows the loop to a stop. */
  paused?: boolean;
  /** Fades both ends. */
  fade?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

import type { HTMLAttributes } from "vue";

/** Props of `ShineBorder`. All are optional. */
export interface ShineBorderProps {
  /** Width of the border, in pixels. @preview min=1 max=8 */
  borderWidth?: number;
  /** Seconds for one cycle. @preview min=2 max=30 */
  duration?: number;
  /** One color, or a list of colors. */
  shineColor?: string | string[];
  /** Turns all animation off: the shine stands still. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

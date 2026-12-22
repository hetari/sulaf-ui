import type { Transition } from "motion-v";
import type { CSSProperties, HTMLAttributes } from "vue";

export interface BorderBeamProps {
  /** Size of the light, in pixels. @preview min=10 max=300 step=10 */
  size?: number;
  /** Seconds for one turn. @preview min=1 max=20 step=0.5 */
  duration?: number;
  /** Starts the turn this many seconds ahead. Use it to keep two beams apart. @preview min=0 max=20 step=0.5 */
  delay?: number;
  /** Color at the head of the light. */
  colorFrom?: string;
  /** Color in the middle of the light, before it fades out. */
  colorTo?: string;
  /** A `motion-v` transition. It is merged over the default one. */
  transition?: Transition;
  /** Turns the other way. */
  reverse?: boolean;
  /** Where the turn starts, in percent of the border. @preview min=0 max=100 step=5 */
  initialOffset?: number;
  /** Width of the border, in pixels. @preview min=1 max=8 */
  borderWidth?: number;
  /** Turns all animation off: the light stands still. Reduced motion hides it, even when this is `false`. */
  disableAnimation?: boolean;
  /** Classes of the moving light. */
  class?: HTMLAttributes["class"];
  /** Styles of the moving light. */
  style?: CSSProperties;
}

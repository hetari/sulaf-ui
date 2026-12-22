import type { ComponentPublicInstance, HTMLAttributes } from "vue";

/** An element, or a component whose root is one. A template ref works as is. */
export type AnimatedBeamTarget = HTMLElement | ComponentPublicInstance | null | undefined;

/** Props of `AnimatedBeam`. All are optional, and no line shows until `from` and `to` are set. */
export interface AnimatedBeamProps {
  /** Element the beam starts at. */
  from?: AnimatedBeamTarget;
  /** Element the beam ends at. */
  to?: AnimatedBeamTarget;
  /** How far the line bends, in pixels. Positive bends up. @preview min=-100 max=100 step=5 */
  curvature?: number;
  /** Sends the light from right to left. */
  reverse?: boolean;
  /** Color of the line under the light. */
  pathColor?: string;
  /** Width of the line, in pixels. @preview min=1 max=8 */
  pathWidth?: number;
  /** Opacity of the line, from 0 to 1. @preview min=0 max=1 step=0.05 */
  pathOpacity?: number;
  /** First color of the light. */
  gradientStartColor?: string;
  /** Last color of the light. */
  gradientStopColor?: string;
  /** Seconds before the first pass. @preview min=0 max=5 step=0.5 */
  delay?: number;
  /** Seconds for one pass. @preview min=1 max=10 step=0.5 */
  duration?: number;
  /** Times the pass repeats after the first one. */
  repeat?: number;
  /** Seconds between two passes. @preview min=0 max=5 step=0.5 */
  repeatDelay?: number;
  /** Moves the start point sideways, in pixels. */
  startXOffset?: number;
  /** Moves the start point up or down, in pixels. */
  startYOffset?: number;
  /** Moves the end point sideways, in pixels. */
  endXOffset?: number;
  /** Moves the end point up or down, in pixels. */
  endYOffset?: number;
  /** Turns all animation off: the light stands still over the whole line. Reduced motion does the same, even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

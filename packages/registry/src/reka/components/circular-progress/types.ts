import type {
  PrimitiveProps,
  ProgressIndicatorProps,
  ProgressRootEmits,
  ProgressRootProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

export type CircularProgressProps = ProgressRootProps & {
  /** Width and height in pixels. */
  size?: number;
  /** Width of the ring in pixels. */
  thickness?: number;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type CircularProgressEmits = ProgressRootEmits;

export type CircularProgressIndicatorProps = ProgressIndicatorProps & {
  class?: HTMLAttributes["class"];
};

export type CircularProgressTrackProps = { class?: HTMLAttributes["class"] };

export type CircularProgressRangeProps = { class?: HTMLAttributes["class"] };

export type CircularProgressCombinedProps = CircularProgressProps & {
  /** Classes for the ring behind the value, such as `stroke-muted`. */
  trackClass?: HTMLAttributes["class"];
  /** Classes for the arc that shows the value, such as `stroke-primary`. */
  rangeClass?: HTMLAttributes["class"];
};

export type CircularProgressValueTextProps = PrimitiveProps & {
  class?: HTMLAttributes["class"];
};

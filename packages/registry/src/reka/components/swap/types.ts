import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type SwapActivationMode = "click" | "hover";
export type SwapAnimation = "fade" | "rotate" | "flip" | "scale";

export interface SwapProps extends PrimitiveProps {
  /** Swapped state. Use with `v-model:swapped`. */
  swapped?: boolean;
  /** Swapped state at start, when you do not use `v-model:swapped`. */
  defaultSwapped?: boolean;
  /** Swap on click, or while the pointer is over it. */
  activationMode?: SwapActivationMode;
  /** How the two states change. */
  animation?: SwapAnimation;
  /** Stops the swap from changing. */
  disabled?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type SwapEmits = {
  /** The swapped state changed. */
  "update:swapped": [swapped: boolean];
};

export interface SwapOnProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface SwapOffProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export type SwapRootContext = {
  swapped: boolean;
  animation: SwapAnimation;
  disableAnimation: boolean;
};

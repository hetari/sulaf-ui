import type { PrimitiveProps, SliderRootProps, SliderThumbProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

// Left out of the Reka props: `min`, `max`, `inverted`, `thumbAlignment` and
// `minStepsBetweenThumbs` would move the handle away from the edge between the two sides.
export type CompareSliderProps = Pick<
  SliderRootProps,
  "as" | "asChild" | "dir" | "disabled" | "name" | "orientation" | "required"
> & {
  /** Size of one step. Use a small value such as `0.1` for smooth drag. */
  step?: SliderRootProps["step"];
  /** Controlled position in percent. Use with `v-model`. */
  modelValue?: number;
  /** Initial position when uncontrolled. */
  defaultValue?: number;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type CompareSliderEmits = {
  /** The position changed. */
  "update:modelValue": [value: number];
  /** A drag ended, or a key changed the position. */
  valueCommit: [value: number];
};

export type CompareSliderBeforeProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

export type CompareSliderAfterProps = CompareSliderBeforeProps;

export type CompareSliderHandleProps = SliderThumbProps & { class?: HTMLAttributes["class"] };

export type CompareSliderLabelProps = CompareSliderBeforeProps;

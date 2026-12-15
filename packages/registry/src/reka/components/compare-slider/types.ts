import type { PrimitiveProps, SliderRootProps, SliderThumbProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

// Left out of the Reka props: `min`, `max`, `inverted`, `thumbAlignment` and
// `minStepsBetweenThumbs` would move the handle away from the edge between the two sides.
export type CompareSliderProps = Pick<
  SliderRootProps,
  "as" | "asChild" | "dir" | "disabled" | "name" | "orientation" | "required" | "step"
> & {
  /** Controlled position in percent. Use with `v-model`. */
  modelValue?: number;
  /** Initial position when uncontrolled. */
  defaultValue?: number;
  class?: HTMLAttributes["class"];
};

export type CompareSliderEmits = {
  /** The position changed. */
  "update:modelValue": [value: number];
  /** A drag ended, or a key changed the position. */
  valueCommit: [value: number];
};

export type CompareSliderBeforeProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

export type CompareSliderAfterProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

export type CompareSliderHandleProps = SliderThumbProps & { class?: HTMLAttributes["class"] };

export type CompareSliderLabelProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

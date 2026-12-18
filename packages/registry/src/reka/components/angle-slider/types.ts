import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type AngleSliderProps = PrimitiveProps & {
  /** Controlled values, one for each thumb. Use with `v-model`. */
  modelValue?: number[];
  /** Initial values when uncontrolled. */
  defaultValue?: number[];
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** Size of one step. */
  step?: number;
  /** Smallest gap between two thumbs, in steps. */
  minStepsBetweenThumbs?: number;
  /** Radius of the track in pixels. */
  size?: number;
  /** Width of the track in pixels. */
  thickness?: number;
  /** Angle of `min` in degrees. `0` is the right side and angles grow clockwise. */
  startAngle?: number;
  /** Angle of `max` in degrees. */
  endAngle?: number;
  /** Turn off pointer and keyboard input. */
  disabled?: boolean;
  /** Run the values the other way around the dial. */
  inverted?: boolean;
  /** Reading direction. `rtl` mirrors the dial. Defaults to the `ConfigProvider` direction. */
  dir?: "ltr" | "rtl";
  /** Name of the form field. Several thumbs submit as `name[]`. */
  name?: string;
  /** Id of the form that owns the field, when the slider is outside it. */
  form?: string;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type AngleSliderEmits = {
  /** The values changed. */
  "update:modelValue": [values: number[]];
  /** A drag ended, or a key changed a value. */
  valueCommit: [values: number[]];
};

export type AngleSliderTrackProps = { class?: HTMLAttributes["class"] };

export type AngleSliderRangeProps = { class?: HTMLAttributes["class"] };

export type AngleSliderThumbProps = PrimitiveProps & {
  /** Position of the thumb's value. Set it when you have several thumbs. */
  index?: number;
  class?: HTMLAttributes["class"];
};

export type AngleSliderValueProps = PrimitiveProps & {
  /** Text after each value. */
  unit?: string;
  class?: HTMLAttributes["class"];
};

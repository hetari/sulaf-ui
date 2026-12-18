import type { Color, ColorSwatchProps, PopoverContentProps, PopoverRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type ColorPickerRootProps = PopoverRootProps & {
  /** The hex color. Use with `v-model`. */
  modelValue?: string;
  /** The first color, and the fallback if `modelValue` is not valid. */
  defaultValue?: string;
  /** Add the alpha slider. The hex gets 8 digits when the color is not opaque. */
  withAlpha?: boolean;
  /** Turn off the trigger and every control. */
  disabled?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type ColorPickerTriggerProps = {
  class?: HTMLAttributes["class"];
  /**
   * `default`: full-width outline button with swatch and hex.
   * `swatch`: compact square control.
   */
  variant?: "default" | "swatch";
  /** Accessible name. The hex is added. `swatch` uses `"Pick color"` if you give none. */
  ariaLabel?: string;
};

export type ColorPickerSwatchProps = ColorSwatchProps & {
  /** CSS color string or a Reka UI `Color`. */
  color: string | Color;
  class?: HTMLAttributes["class"];
};

// `sticky` is left out: with it, `vue-tsc` in a Nuxt app types the component's props as `never`.
export type ColorPickerContentProps = Omit<PopoverContentProps, "sticky"> & {
  class?: HTMLAttributes["class"];
  /** Hide the header row (large swatch and hex summary). */
  hidePreview?: boolean;
  /** Hide the hex and H/S/L fields. */
  hideFields?: boolean;
};

export type ColorPickerEmits = {
  /** The color changed. */
  "update:modelValue": [value: string | undefined];
  /** The popover opened or closed. */
  "update:open": [open: boolean];
};

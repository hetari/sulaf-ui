import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** The kind of image the pad makes. */
export type SignaturePadFormat = "png" | "jpeg" | "svg";

export type SignaturePadProps = PrimitiveProps & {
  /** The strokes, one SVG path each. Use with `v-model`. */
  modelValue?: string[];
  /** The strokes at start, when you do not use `v-model`. */
  defaultValue?: string[];
  /** The kind of image for `drawEnd` and the form value. */
  format?: SignaturePadFormat;
  /** Color of the ink. Without it, the screen uses the text color and images use black. */
  penColor?: string;
  /** Color behind the ink in images. A JPEG is white without it. */
  backgroundColor?: string;
  /** Width of the pen, in pixels. @preview min=1 max=12 step=0.5 */
  size?: number;
  /** How much the pressure or speed changes the width. @preview min=-1 max=1 step=0.1 */
  thinning?: number;
  /** How much the edges of a stroke are softened. @preview min=0 max=1 step=0.1 */
  smoothing?: number;
  /** How much a shaky line is straightened. @preview min=0 max=1 step=0.1 */
  streamline?: number;
  /** Turns off drawing and the buttons. */
  disabled?: boolean;
  /** Shows the signature and stops changes. */
  readonly?: boolean;
  /** Sends the image with a form under this name. */
  name?: string;
  /** Stops the form while the pad is empty. Needs `name`. */
  required?: boolean;
  class?: HTMLAttributes["class"];
};

export type SignaturePadEmits = {
  /** The strokes changed. */
  "update:modelValue": [value: string[]];
  /** A stroke started. */
  drawStart: [];
  /** A stroke ended. The value is the image as a data URL. */
  drawEnd: [image: string];
};

export type SignaturePadCanvasProps = {
  /** The accessible name of the drawing area. Change it to translate the text. */
  label?: (empty: boolean) => string;
  class?: HTMLAttributes["class"];
};

export type SignaturePadClearProps = PrimitiveProps & {
  /** The look of the button. */
  variant?: ButtonVariants["variant"];
  /** The size of the button. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
};

export type SignaturePadUndoProps = SignaturePadClearProps;

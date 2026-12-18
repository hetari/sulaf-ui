import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { Color, PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type QrCodeShape = "dots" | "square" | "rounded" | "diamond";

/** Error correction: how much of the code can be hidden. `L` 7%, `M` 15%, `Q` 25%, `H` 30%. */
export type QrCodeLevel = "L" | "M" | "Q" | "H";

export type QrCodeFormat = "png" | "svg";

export type QrCodeProps = PrimitiveProps & {
  /** Text or URL to encode. Nothing is drawn when it is empty. */
  value: string;
  /** Shape of the modules. The corner squares follow it. */
  shape?: QrCodeShape;
  /**
   * Width and height in pixels.
   * @preview min=96 max=400 step=8
   */
  size?: number;
  /** Error correction level. Defaults to `M`, or `H` with a logo. */
  level?: QrCodeLevel;
  /**
   * Empty border around the code, in modules.
   * @preview min=0 max=8 step=1
   */
  margin?: number;
  /**
   * Part of the code width kept clear in the center for a logo, from `0` to `0.3`.
   * @preview min=0 max=0.3 step=0.01
   */
  logoSize?: number;
  /** Color of the modules. Defaults to the text color. */
  color?: string | Color;
  /** Color of the three corner squares. Defaults to `color`. */
  eyeColor?: string | Color;
  /** Color behind the code. Defaults to the background token. */
  backgroundColor?: string | Color;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type QrCodeEmits = {
  /** The value cannot be encoded, for example because it is too long. */
  error: [error: Error];
};

export type QrCodeSvgProps = { class?: HTMLAttributes["class"] };

export type QrCodeOverlayProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

export type QrCodeDownloadProps = PrimitiveProps & {
  /** File type to save. */
  format?: QrCodeFormat;
  /** File name without the extension. */
  filename?: string;
  /**
   * Width and height of the PNG in pixels.
   * @preview min=256 max=2048 step=128
   */
  resolution?: number;
  /** Button style. */
  variant?: ButtonVariants["variant"];
  /** Button size. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
};

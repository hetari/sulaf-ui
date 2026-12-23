import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** The outline of the media. */
export type InlineMediaShape = "square" | "portrait" | "pill" | "circle";
/** `default` is flat, `tile` is a raised card. */
export type InlineMediaVariant = "default" | "tile";
/** How one item changes into the next. */
export type InlineMediaTransition = "blur" | "fade" | "slide" | "flip";

// `asChild` is left out: the root renders its own layers, so there is no one child to merge into.
export interface InlineMediaProps<T = unknown> extends Pick<PrimitiveProps, "as"> {
  /** Media to change between, such as image URLs or emoji. Without it, the slot shows once. */
  items?: readonly T[];
  /** Position of the item on show. Use with `v-model:index`. */
  index?: number;
  /** Position at start, when you do not use `v-model:index`. */
  defaultIndex?: number;
  /** Milliseconds that each item stays before the next one. `0` stops the automatic change. @preview min=0 max=6000 step=250 */
  interval?: number;
  /** Holds the current item while a mouse pointer is over it. */
  pauseOnHover?: boolean;
  /** Outline of the media. Its size follows the font size of the text around it. */
  shape?: InlineMediaShape;
  /** `tile` is a raised card, for an emoji or an icon. */
  variant?: InlineMediaVariant;
  /** How one item changes into the next. */
  transition?: InlineMediaTransition;
  /** Milliseconds that one change takes. @preview min=100 max=1500 step=50 */
  duration?: number;
  /** Turns all animation off, with no automatic change. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  /** Text for screen readers, for media that carries meaning. Without it, the media is hidden from them. */
  label?: string;
  /** Classes of the root. Set the size and the radius here. */
  class?: HTMLAttributes["class"];
}

export type InlineMediaEmits = {
  /** The item on show changed. */
  "update:index": [index: number];
};

/** The slots of `InlineMedia`. */
export type InlineMediaSlots<T = unknown> = {
  /** The media: an image, a video, an emoji or an icon. With `items`, it renders once for each. */
  default?: (props: {
    /** The entry of `items`. `undefined` without `items`. */
    item: T;
    /** Its position in `items`. */
    index: number;
  }) => unknown;
};

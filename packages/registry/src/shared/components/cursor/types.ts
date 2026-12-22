import type { HTMLAttributes } from "vue";

/** The pointer of one person. */
export type CursorProps = {
  /** Pixels from the left edge of the positioned parent to the tip of the arrow. */
  x: number;
  /** Pixels from the top edge of the positioned parent to the tip of the arrow. */
  y: number;
  /** The name of the person, shown in the tag. */
  name?: string;
  /** A short message, shown under the name. */
  message?: string;
  /** A CSS color for the arrow and the tag, such as `var(--chart-1)`. The text turns black or white to match. */
  color?: string;
  /** Jumps to each new position with no glide. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

/** The arrow. */
export type CursorPointerProps = { class?: HTMLAttributes["class"] };
/** The tag next to the arrow, which holds the name and the message. */
export type CursorBodyProps = { class?: HTMLAttributes["class"] };
/** The name in the tag. */
export type CursorNameProps = { class?: HTMLAttributes["class"] };
/** The message under the name. */
export type CursorMessageProps = { class?: HTMLAttributes["class"] };

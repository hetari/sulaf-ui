import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** One number for both directions, or a different gap for columns and rows. */
export type MasonryGap = number | { column: number; row: number };

export type MasonryProps = Omit<PrimitiveProps, "asChild"> & {
  /** Wanted width of a column in pixels. The number of columns follows from it. */
  columnWidth?: number;
  /** Fixed number of columns. Overrides `columnWidth`. */
  columnCount?: number;
  /** Most columns to show, however wide the container is. */
  maxColumnCount?: number;
  /** Space between items in pixels. */
  gap?: MasonryGap;
  /** Keep the items close to reading order, from left to right. */
  linear?: boolean;
  /** Height in pixels to guess for items that are not measured yet. */
  itemHeight?: number;
  /** Width in pixels to use on the server, where the container cannot be measured. */
  defaultWidth?: number;
  /** Screens of items to render above and below the window. */
  overscan?: number;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type MasonryItemProps = PrimitiveProps & {
  class?: HTMLAttributes["class"];
};

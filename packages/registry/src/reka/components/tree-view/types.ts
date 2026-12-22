import type {
  PrimitiveProps,
  TreeItemProps,
  TreeItemSelectEvent,
  TreeItemToggleEvent,
  TreeRootEmits,
  TreeRootProps,
  TreeVirtualizerProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = {
  /** Classes for the element, merged with its own. */
  class?: HTMLAttributes["class"];
};

export type TreeViewProps<T = any> = Omit<TreeRootProps<T, any, boolean>, "as" | "getKey"> &
  WithClass & {
    /**
     * The unique key of an item. `expanded` and `defaultExpanded` hold these keys.
     * @default the `id` of the item, or a generated key if it has none
     */
    getKey?: TreeRootProps<T>["getKey"];
    /**
     * The element or component to render the tree as.
     * @default "ul"
     */
    as?: PrimitiveProps["as"];
    /** Turns all animation off. Reduced motion is followed even when this is `false`. */
    disableAnimation?: boolean;
  };
export type TreeViewEmits = TreeRootEmits<any, boolean> & {
  /** The selection changed. */
  "update:modelValue": TreeRootEmits<any, boolean>["update:modelValue"];
  /** The open items changed. */
  "update:expanded": TreeRootEmits<any, boolean>["update:expanded"];
};
export type TreeViewItemProps<T = any> = Omit<TreeItemProps<T>, "as" | "value" | "level"> &
  WithClass & {
    /** The item of the row. It comes with `item.bind`. */
    value: TreeItemProps<T>["value"];
    /** The depth of the row. It comes with `item.bind`. */
    level: TreeItemProps<T>["level"];
    /**
     * The element or component to render the row as.
     * @default "li"
     */
    as?: PrimitiveProps["as"];
  };
export type TreeViewVirtualizerProps<T = any> = WithClass & {
  /**
   * The height of one row with the space after it, in pixels, or a function that returns it
   * for each row index.
   * @default 40, or 48 with a touch pointer
   */
  estimateSize?: TreeVirtualizerProps["estimateSize"];
  /**
   * How many rows to render outside the visible area.
   * @default 12
   */
  overscan?: number;
  /** The text of an item, for type-ahead. */
  textContent?: (item: T) => string;
};
export type TreeViewItemEmits<T = any> = {
  /**
   * A row is about to be selected or cleared, also by the keys that select many rows.
   * Call `event.preventDefault()` to stop it. For a row that is not on screen, the focused row
   * emits it, so read the item from `event.detail.value`.
   */
  select: [event: TreeItemSelectEvent<T>];
  /** A row is about to open or close. Call `event.preventDefault()` to stop it. */
  toggle: [event: TreeItemToggleEvent<T>];
};

import type { TreeViewEmits, TreeViewProps } from "../tree-view";

/** The kind of value in a row. It is also the `data-type` of the value. */
export type JsonNodeType =
  | "array"
  | "bigint"
  | "boolean"
  | "circular"
  | "date"
  | "error"
  | "function"
  | "map"
  | "null"
  | "number"
  | "object"
  | "regex"
  | "set"
  | "string"
  | "symbol"
  | "typedarray"
  | "undefined"
  | "weakmap"
  | "weakset";

/** One row of the tree: a key and its value. */
export type JsonNode = {
  /** The path from the root, such as `$/user/name`. `expanded` holds these. */
  id: string;
  /** The key of the value in its parent. Empty on the root. */
  key: string;
  /** What type-ahead matches: the key, without the quotes of `quotesOnKeys`. */
  textValue?: string;
  /** The value of the row. */
  value: unknown;
  /** The kind of the value. */
  type: JsonNodeType;
  /** The property is not enumerable, or is made by the tree, such as `[[Entries]]`. */
  hidden?: boolean;
  /** The rows inside this one. Absent when the value has none. */
  children?: JsonNode[];
};

/** A piece of the text of a value. */
export type JsonPreviewPart = {
  /** The text to show. */
  text: string;
  /** The type of the value, on the pieces that are the value itself. */
  type?: JsonNodeType;
};

/** What the previews and rows show. */
export type JsonPreviewOptions = {
  /**
   * How many characters of a string show in the preview of its parent.
   * @default 30
   */
  collapseStringsAfterLength?: number;
  /**
   * Longer arrays split into groups of this many items. `0` turns groups off.
   * @default 100
   */
  groupArraysAfterLength?: number;
  /**
   * How many entries an object, array, map or set lists in its preview.
   * @default 3
   */
  maxPreviewItems?: number;
  /**
   * Shows properties that are not enumerable.
   * @default true
   */
  showNonenumerable?: boolean;
};

/**
 * The props of `JsonTreeView`: those of `TreeView`, without `items`, `getKey` and `getChildren`,
 * which the component builds from `data`.
 */
export type JsonTreeViewProps = Omit<TreeViewProps<JsonNode>, "items" | "getKey" | "getChildren"> &
  JsonPreviewOptions & {
    /** The value to show: JSON, or any other JavaScript value. */
    data: unknown;
    /**
     * How many levels are open at first. The root is level 1. `defaultExpanded` wins over it.
     * @default 1
     */
    defaultExpandedDepth?: number;
    /** Puts keys in quotes, as in JSON. */
    quotesOnKeys?: boolean;
    /** Lets people select rows. Without it, the tree only opens and closes, also with `multiple`. */
    selectable?: boolean;
  };

/** The events of `JsonTreeView`, the same as those of `TreeView`. */
export type JsonTreeViewEmits = TreeViewEmits;

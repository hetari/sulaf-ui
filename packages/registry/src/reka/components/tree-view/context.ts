import { createContext } from "reka-ui";
import type { Ref } from "vue";

export type TreeViewContext = {
  disableAnimation: Readonly<Ref<boolean>>;
  /** Rows created after the tree is on screen play the enter motion. */
  mounted: Readonly<Ref<boolean>>;
  selectionBehavior: Readonly<Ref<"toggle" | "replace">>;
  /** Keys of the disabled rows, which the keys that select many rows must skip. */
  disabledKeys: Set<string>;
};

export const [useTreeViewContext, provideTreeViewContext] =
  createContext<TreeViewContext>("TreeView");

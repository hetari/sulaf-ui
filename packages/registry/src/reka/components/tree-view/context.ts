import { createContext } from "reka-ui";
import type { Ref } from "vue";

export type TreeViewContext = {
  disableAnimation: Readonly<Ref<boolean>>;
  /** Rows created after the tree is on screen play the enter motion. */
  mounted: Readonly<Ref<boolean>>;
  selectionBehavior: Readonly<Ref<"toggle" | "replace">>;
  /** Keys of the disabled rows, which the keys that select many rows must skip. */
  disabledKeys: Set<string>;
  /** The `select` event of each row on screen, by key. It returns `false` when stopped. */
  rowSelects: Map<string, (item: unknown, originalEvent: KeyboardEvent) => boolean>;
  /** How a new row comes in: with the enter motion, or back from where it was leaving. */
  enterRow: (key: string) => { enters: boolean; resume?: (row: HTMLElement) => void };
};

export const [useTreeViewContext, provideTreeViewContext] =
  createContext<TreeViewContext>("TreeView");

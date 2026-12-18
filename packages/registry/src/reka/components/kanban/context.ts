import { createContext } from "reka-ui";
import type { ComputedRef, Ref, ShallowRef } from "vue";

import type { UniqueIdentifier } from "./types";

export type KanbanContext = {
  /** The column ids, in order. */
  columns: ComputedRef<string[]>;
  /** The item ids of each column, in order. */
  ids: ComputedRef<Record<string, UniqueIdentifier[]>>;
  /** The id of the column or item that is dragged. */
  activeId: Ref<UniqueIdentifier | undefined>;
  columnLabel: (column: string) => string;
  /** `false` with `disableAnimation`, or when the user asks for reduced motion. */
  animated: ComputedRef<boolean>;
  /** For CSS motion, which follows reduced motion on its own. */
  disableAnimation: Ref<boolean | undefined>;
};

export type KanbanColumnContext = {
  value: Ref<string>;
  isDragging: Ref<boolean>;
  disabled: Ref<boolean>;
  /** The element of `KanbanColumnHandle`, if the column has one. */
  handleElement: ShallowRef<HTMLElement | null>;
};

export type KanbanItemContext = {
  isDragging: Ref<boolean>;
  disabled: Ref<boolean>;
  /** The element of `KanbanItemHandle`, if the item has one. */
  handleElement: ShallowRef<HTMLElement | null>;
};

export const [injectKanbanContext, provideKanbanContext] = createContext<KanbanContext>("Kanban");

export const [injectKanbanColumnContext, provideKanbanColumnContext] =
  createContext<KanbanColumnContext>("KanbanColumn");

export const [injectKanbanItemContext, provideKanbanItemContext] =
  createContext<KanbanItemContext>("KanbanItem");

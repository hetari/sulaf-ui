import { createContext } from "reka-ui";
import type { ComputedRef, Ref, ShallowRef } from "vue";

import type { SortableOrientation, UniqueIdentifier } from "./types";

export type SortableContext = {
  /** The ids of the items, in order. */
  ids: ComputedRef<UniqueIdentifier[]>;
  orientation: Ref<SortableOrientation>;
  /** The element of `SortableContent`. The dragged item stays inside it. */
  contentElement: ShallowRef<HTMLElement | null>;
};

export type SortableItemContext = {
  isDragging: Ref<boolean>;
  disabled: Ref<boolean>;
  hasHandle: ComputedRef<boolean>;
  setHandleElement: (element: HTMLElement | null) => void;
};

export const [injectSortableContext, provideSortableContext] =
  createContext<SortableContext>("Sortable");

export const [injectSortableItemContext, provideSortableItemContext] =
  createContext<SortableItemContext>("SortableItem");

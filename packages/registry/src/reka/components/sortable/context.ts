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
  /** The element of `SortableItemHandle`, if the item has one. */
  handleElement: ShallowRef<HTMLElement | null>;
};

export const [injectSortableContext, provideSortableContext] =
  createContext<SortableContext>("Sortable");

export const [injectSortableItemContext, provideSortableItemContext] =
  createContext<SortableItemContext>("SortableItem");

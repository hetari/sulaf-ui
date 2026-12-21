import { createContext } from "reka-ui";
import type { ComputedRef, Ref, ShallowRef } from "vue";

import type { SortableOrientation, UniqueIdentifier } from "./types";

export type SortableContext = {
  /** The ids of the items, in order. */
  ids: ComputedRef<UniqueIdentifier[]>;
  orientation: Ref<SortableOrientation>;
  /** `false` with `disableAnimation`, or when the user asks for reduced motion. */
  animated: ComputedRef<boolean>;
  /** For CSS motion, which follows reduced motion on its own. */
  disableAnimation: Ref<boolean | undefined>;
  /** The element of `SortableContent`. Past its edges, the dragged item is rubber-banded. */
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

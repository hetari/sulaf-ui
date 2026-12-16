import { createContext } from "reka-ui";
import type { ComputedRef, Ref, ShallowRef } from "vue";

import type { Positioner } from "./positioner";

export type MasonryContext = {
  positioner: ShallowRef<Positioner>;
  columnWidth: ComputedRef<number>;
  /** Changes when the positioner changes in place, so the viewport renders again. */
  layoutVersion: Ref<number>;
  scrollTop: ComputedRef<number>;
  windowHeight: Ref<number>;
  isScrolling: Ref<boolean>;
  itemHeight: Ref<number>;
  overscan: Ref<number>;
  /** Takes the keys of the items in order, and moves the measured heights with them. */
  reconcile: (keys: PropertyKey[]) => void;
  register: (index: number, element: HTMLElement) => void;
  unregister: (element: HTMLElement) => void;
};

export const [injectMasonryContext, provideMasonryContext] =
  createContext<MasonryContext>("Masonry");

export type MasonryItemContext = {
  index: Ref<number>;
  left: Ref<number | undefined>;
  top: Ref<number | undefined>;
  /** The item is only rendered to be measured. */
  hidden: Ref<boolean>;
};

export const [injectMasonryItemContext, provideMasonryItemContext] =
  createContext<MasonryItemContext>("MasonryViewport");

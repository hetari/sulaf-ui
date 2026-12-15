import { createContext } from "reka-ui";
import type { ComputedRef, Ref } from "vue";

export type CompareSliderContext = {
  /** Position of the edge between the two sides, in percent from the start. */
  position: ComputedRef<number>;
  vertical: ComputedRef<boolean>;
  rtl: ComputedRef<boolean>;
  disabled: Ref<boolean | undefined>;
};

export const [injectCompareSliderContext, provideCompareSliderContext] =
  createContext<CompareSliderContext>("CompareSlider");

/** The side that a label sits in. */
export const [injectCompareSliderSide, provideCompareSliderSide] = createContext<
  "before" | "after"
>(["CompareSliderBefore", "CompareSliderAfter"], "CompareSliderSide");

import { createContext } from "reka-ui";
import type { ComputedRef, Ref } from "vue";

export type AngleSliderContext = {
  values: ComputedRef<number[]>;
  min: Ref<number>;
  max: Ref<number>;
  size: Ref<number>;
  thickness: Ref<number>;
  startAngle: Ref<number>;
  endAngle: Ref<number>;
  disabled: Ref<boolean>;
  inverted: Ref<boolean>;
  rtl: ComputedRef<boolean>;
  /** Mounted thumbs by index, so focus can follow a value that changes place. */
  thumbs: Map<number, HTMLElement>;
  onThumbKeydown: (event: KeyboardEvent, index: number) => void;
};

export const [injectAngleSliderContext, provideAngleSliderContext] =
  createContext<AngleSliderContext>("AngleSlider");

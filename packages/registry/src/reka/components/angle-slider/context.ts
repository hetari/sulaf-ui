import { createContext } from "reka-ui";
import type { ComputedRef } from "vue";

import type { AngleSliderProps } from "./types";

/** Root props, with the defaults applied. */
export type AngleSliderResolvedProps = AngleSliderProps &
  Required<
    Pick<
      AngleSliderProps,
      | "min"
      | "max"
      | "step"
      | "minStepsBetweenThumbs"
      | "size"
      | "thickness"
      | "startAngle"
      | "endAngle"
      | "inverted"
    >
  >;

export type AngleSliderContext = {
  props: AngleSliderResolvedProps;
  values: ComputedRef<number[]>;
  /** Where to draw the values. Differs from `values` only while a thumb glides. */
  drawnValues: ComputedRef<number[]>;
  rtl: ComputedRef<boolean>;
  /** Degrees on the dial where `value` sits. */
  getAngle: (value: number) => number;
  /** Lowest and highest value of one thumb, as its neighbors allow. */
  getLimits: (index: number) => [number, number];
  onThumbKeydown: (event: KeyboardEvent, index: number) => void;
};

export const [injectAngleSliderContext, provideAngleSliderContext] =
  createContext<AngleSliderContext>("AngleSlider");

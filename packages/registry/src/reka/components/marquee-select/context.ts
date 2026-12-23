import { createContext } from "reka-ui";
import type { AcceptableValue, ListboxItemEmits } from "reka-ui";
import type { Ref } from "vue";

import type { MarqueeSelectIntersect } from "./types";

export type MarqueeSelectItemEntry = { ref: HTMLElement; value?: AcceptableValue };

export type MarqueeSelectContext = {
  disableAnimation: Readonly<Ref<boolean>>;
  disabled: Readonly<Ref<boolean>>;
  multiple: Readonly<Ref<boolean>>;
  intersect: Readonly<Ref<MarqueeSelectIntersect>>;
  threshold: Readonly<Ref<number>>;
  max: Readonly<Ref<number | undefined>>;
  /** The box covered more than `max`. `value` is the first one over the limit. */
  onInvalid: (value: AcceptableValue) => void;
  /** Every rendered item in page order, the disabled ones too. */
  getItems: () => MarqueeSelectItemEntry[];
  getValues: () => AcceptableValue[];
  setValues: (values: AcceptableValue[]) => void;
  highlight: (value: AcceptableValue) => void;
  onItemSelect: (event: ListboxItemEmits["select"][0]) => void;
  onStart: () => void;
  onEnd: (payload: { canceled: boolean }) => void;
};

export const [useMarqueeSelectContext, provideMarqueeSelectContext] =
  createContext<MarqueeSelectContext>("MarqueeSelect");

import { createContext } from "reka-ui";
import type { Ref } from "vue";

export type YearPickerContext = {
  /** Which Reka primitive the parts render: the range one, or the single one. */
  range: Readonly<Ref<boolean>>;
};

export const [useYearPickerContext, provideYearPickerContext] =
  createContext<YearPickerContext>("YearPicker");

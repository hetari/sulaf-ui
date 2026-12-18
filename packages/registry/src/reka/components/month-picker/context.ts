import { createContext } from "reka-ui";
import type { Ref } from "vue";

export type MonthPickerContext = {
  /** Which Reka primitive the parts render: the range one, or the single one. */
  range: Readonly<Ref<boolean>>;
};

export const [useMonthPickerContext, provideMonthPickerContext] =
  createContext<MonthPickerContext>("MonthPicker");

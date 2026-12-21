import type { DateValue } from "reka-ui";
import { createContext } from "reka-ui";
import type { ComputedRef, Ref } from "vue";

export const [useMiniCalendarContext, provideMiniCalendarContext] = createContext<{
  /** The days on screen. */
  dates: ComputedRef<DateValue[]>;
  /** The selected day as `yyyy-mm-dd`. */
  selected: ComputedRef<string | undefined>;
  locale: Ref<string>;
  prevDisabled: ComputedRef<boolean>;
  nextDisabled: ComputedRef<boolean>;
  isDisabled: (date: DateValue) => boolean;
  select: (date: DateValue) => void;
  page: (direction: 1 | -1) => void;
}>("MiniCalendar");

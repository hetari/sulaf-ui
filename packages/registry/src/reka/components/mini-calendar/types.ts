import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type {
  DateValue,
  PrimitiveProps,
  ToggleGroupItemProps,
  ToggleGroupRootProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

export type MiniCalendarProps = PrimitiveProps & {
  /** The selected day. Use with `v-model`. */
  modelValue?: DateValue;
  /** The selected day at start, when you do not use `v-model`. */
  defaultValue?: DateValue;
  /** The first day on screen. Use with `v-model:start-date`. */
  startDate?: DateValue;
  /** The first day at start. Without it, the selected day, or today. */
  defaultStartDate?: DateValue;
  /** How many days show at once. @preview min=3 max=10 step=1 */
  days?: number;
  /** How many days an arrow moves. All of the days on screen by default. @preview min=1 max=10 step=1 */
  step?: number;
  /** The first day that can be picked. */
  minValue?: DateValue;
  /** The last day that can be picked. */
  maxValue?: DateValue;
  /** Returns true for a day that cannot be picked. */
  isDateDisabled?: (date: DateValue) => boolean;
  /** The locale for month and day names. */
  locale?: string;
  /** Turns off the days and the arrows. */
  disabled?: boolean;
  class?: HTMLAttributes["class"];
};

export type MiniCalendarEmits = {
  /** The selected day changed. */
  "update:modelValue": [date: DateValue];
  /** The first day on screen changed. */
  "update:startDate": [date: DateValue];
};

export type MiniCalendarNavProps = PrimitiveProps & {
  /** The look of the button. */
  variant?: ButtonVariants["variant"];
  /** The size of the button. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
};

export type MiniCalendarPrevProps = MiniCalendarNavProps;
export type MiniCalendarNextProps = MiniCalendarNavProps;

/** `MiniCalendar` owns the selected day and `disabled`. `name` sends the day as `yyyy-mm-dd`. */
export type MiniCalendarDaysProps = Omit<
  ToggleGroupRootProps,
  "type" | "modelValue" | "defaultValue" | "disabled"
> & {
  class?: HTMLAttributes["class"];
};

export type MiniCalendarDayProps = Omit<ToggleGroupItemProps, "value"> & {
  /** The day this button picks. */
  date: DateValue;
  class?: HTMLAttributes["class"];
};

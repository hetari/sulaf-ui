import type {
  DateRange,
  DateValue,
  MonthPickerRootProps,
  MonthRangePickerRootProps,
  MonthPickerGridProps as RekaMonthPickerGridProps,
  MonthPickerHeaderProps as RekaMonthPickerHeaderProps,
  MonthPickerHeadingProps as RekaMonthPickerHeadingProps,
  MonthPickerNextProps as RekaMonthPickerNextProps,
  MonthPickerPrevProps as RekaMonthPickerPrevProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

/** One month, several months with `multiple`, or a start and end month with `range`. */
export type MonthPickerValue = DateValue | DateValue[] | DateRange;

export interface MonthPickerProps<T extends MonthPickerValue = MonthPickerValue>
  extends
    Omit<MonthPickerRootProps, "modelValue" | "defaultValue" | "multiple">,
    Pick<MonthRangePickerRootProps, "allowNonContiguousRanges" | "maximumMonths" | "fixedDate"> {
  /** Picks several months. Ignored with `range`. */
  multiple?: boolean;
  /** Picks a start and an end month. The value is then `{ start, end }`. */
  range?: boolean;
  /** The selected value. Use with `v-model`. */
  modelValue?: T | null;
  /** The value at start, when you do not use `v-model`. */
  defaultValue?: T;
  class?: HTMLAttributes["class"];
}

export type MonthPickerEmits<T extends MonthPickerValue = MonthPickerValue> = {
  /** The selected value changed. */
  "update:modelValue": [value: T | undefined];
  /** The month that has focus, and so the year on screen, changed. */
  "update:placeholder": [date: DateValue];
  /** The start month changed. Only with `range`. */
  "update:startValue": [date: DateValue | undefined];
};

export type MonthPickerHeaderProps = RekaMonthPickerHeaderProps & {
  class?: HTMLAttributes["class"];
};

export type MonthPickerHeadingProps = RekaMonthPickerHeadingProps & {
  class?: HTMLAttributes["class"];
};

export type MonthPickerPrevProps = RekaMonthPickerPrevProps & {
  class?: HTMLAttributes["class"];
};

export type MonthPickerNextProps = RekaMonthPickerNextProps & {
  class?: HTMLAttributes["class"];
};

export type MonthPickerGridProps = RekaMonthPickerGridProps & {
  class?: HTMLAttributes["class"];
};

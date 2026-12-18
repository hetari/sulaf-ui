import type {
  DateRange,
  DateValue,
  PrimitiveProps,
  YearPickerGridProps as RekaGridProps,
  YearPickerHeadingProps as RekaHeadingProps,
  YearPickerNextProps as RekaNextProps,
  YearPickerPrevProps as RekaPrevProps,
  YearPickerRootProps,
  YearRangePickerRootProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

/** One year, a list of years with `multiple`, or a start and an end with `range`. */
export type YearPickerValue = DateValue | DateValue[] | DateRange;

export interface YearPickerProps<T extends YearPickerValue = YearPickerValue>
  extends
    Omit<YearPickerRootProps, "modelValue" | "defaultValue" | "multiple">,
    Omit<YearRangePickerRootProps, "modelValue" | "defaultValue"> {
  /** Picks several years. Ignored with `range`. */
  multiple?: boolean;
  /** Picks a start year and an end year. */
  range?: boolean;
  /** The selected value. Use with `v-model`. A `DateRange` with `range`, a list with `multiple`. */
  modelValue?: T | null;
  /** The value at start, when you do not use `v-model`. */
  defaultValue?: T;
  class?: HTMLAttributes["class"];
}

export type YearPickerEmits<T extends YearPickerValue = YearPickerValue> = {
  /** The selected value changed. */
  "update:modelValue": [value: T | undefined];
  /** The year in focus changed, which can change the page. */
  "update:placeholder": [date: DateValue];
  /** With `range`, the start year changed. */
  "update:startValue": [date: DateValue | undefined];
};

export interface YearPickerHeaderProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface YearPickerHeadingProps extends RekaHeadingProps {
  class?: HTMLAttributes["class"];
}

export interface YearPickerPrevProps extends RekaPrevProps {
  class?: HTMLAttributes["class"];
}

export interface YearPickerNextProps extends RekaNextProps {
  class?: HTMLAttributes["class"];
}

export interface YearPickerGridProps extends RekaGridProps {
  class?: HTMLAttributes["class"];
}

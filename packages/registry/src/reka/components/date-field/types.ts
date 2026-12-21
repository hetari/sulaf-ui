import type { DateFieldRootEmits, DateFieldRootProps, DateRange, DateValue } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** The value of the field: one date, or a `{ start, end }` pair when `range` is on. */
export type DateFieldValue<Range extends boolean = boolean> = Range extends true
  ? DateRange
  : DateValue;

export interface DateFieldProps<Range extends boolean = boolean> extends Omit<
  DateFieldRootProps,
  "modelValue" | "defaultValue"
> {
  /** Takes a start date and an end date in one field. */
  // `& boolean` makes Vue cast `<DateField range />` to `true`.
  range?: Range & boolean;
  /** The date, or the `{ start, end }` pair with `range`. Use with `v-model`. */
  modelValue?: DateFieldValue<Range> | null;
  /** The value at start, when you do not use `v-model`. */
  defaultValue?: DateFieldValue<Range>;
  /**
   * Text between the start date and the end date. Only with `range`.
   * @default "–"
   */
  separator?: string;
  /**
   * Name of the start date for screen readers. Only with `range`.
   * @default "Start date"
   */
  startLabel?: string;
  /**
   * Name of the end date for screen readers. Only with `range`.
   * @default "End date"
   */
  endLabel?: string;
  /** Snaps a typed time to the nearest `step`. Not used with `range`. */
  stepSnapping?: boolean;
  /** Classes of the field. */
  class?: HTMLAttributes["class"];
}

export type DateFieldEmits<Range extends boolean = boolean> = {
  /** The value changed. It is a `{ start, end }` pair with `range`. */
  "update:modelValue": [value: Range extends true ? DateRange : DateValue | undefined];
  /** The date that fills the empty parts changed. */
  "update:placeholder": DateFieldRootEmits["update:placeholder"];
};

import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type {
  PopoverContentEmits,
  PopoverContentProps,
  PrimitiveProps,
  TimeFieldRootProps,
  TimeRangeFieldRootEmits,
  TimeRangeFieldRootProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

import type { TimeParts } from "./utils";

export type TimePickerHourCycle = 12 | 24;
export type TimePickerPart = "hour" | "minute" | "second" | "period";
export type TimePickerPeriodValue = "AM" | "PM";
export type TimePickerGroupClickAction = "focus" | "open";

/** A time as text: `HH:mm`, or `HH:mm:ss` when `showSeconds` is on. Always 24-hour. */
export type TimePickerValue = string;

/** One end of a range. */
export type TimePickerRangeType = "start" | "end";

/** The value with `range`. An end with no time is `""`. */
export type TimePickerRangeValue = { start: TimePickerValue; end: TimePickerValue };

/** A single time, or a range with `range`. */
export type TimePickerModelValue = TimePickerValue | TimePickerRangeValue;

export interface TimePickerProps<
  T extends TimePickerModelValue = TimePickerValue,
> extends PrimitiveProps {
  /** Time as `HH:mm` or `HH:mm:ss`, 24-hour, or `""`. With `range`, `{ start, end }`. Use with `v-model`. */
  modelValue?: T;
  /** Value at start, when you do not use `v-model`. */
  defaultValue?: T;
  /** Picks a start and an end time. The value is then `{ start, end }`. */
  range?: boolean;
  /** With `range`, lets the end be before the start, for a range that goes past midnight. */
  allowWrap?: boolean;
  /** Open state of the list. Use with `v-model:open`. */
  open?: boolean;
  /** Open state at start, when you do not use `v-model:open`. */
  defaultOpen?: boolean;
  /** Open the list when a part of the field gets focus. */
  openOnFocus?: boolean;
  /** What a click on the empty space of the field does. */
  inputGroupClickAction?: TimePickerGroupClickAction;
  /** Earliest time, as `HH:mm` or `HH:mm:ss`. */
  min?: TimePickerValue;
  /** Latest time, as `HH:mm` or `HH:mm:ss`. */
  max?: TimePickerValue;
  /** Hours between two items of the list. @preview min=1 max=12 step=1 */
  hourStep?: number;
  /** Minutes between two items of the list. @preview min=1 max=30 step=1 */
  minuteStep?: number;
  /** Seconds between two items of the list. @preview min=1 max=30 step=1 */
  secondStep?: number;
  /** Adds a seconds part. The value then has seconds. */
  showSeconds?: boolean;
  /** 12 or 24 hours. Without it, the locale decides. */
  hourCycle?: TimePickerHourCycle;
  /** Locale of the field, such as `en-US` or `ar-EG`. Without it, the app locale is used. */
  locale?: string;
  /** Name of the hidden input, for forms. It sends `HH:mm:ss`. */
  name?: string;
  /** Stops all input. */
  disabled?: boolean;
  /** Shows the time, and stops edits. */
  readonly?: boolean;
  /** The hidden input is required. */
  required?: boolean;
  /** Marks the field as invalid. A time outside `min` and `max` is invalid too. */
  invalid?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type TimePickerEmits<T extends TimePickerModelValue = TimePickerValue> = {
  /** The time or the range changed. */
  "update:modelValue": [value: T];
  /** The list opened or closed. */
  "update:open": [open: boolean];
};

export interface TimePickerLabelProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface TimePickerInputGroupProps
  extends
    PrimitiveProps,
    Pick<
      TimeRangeFieldRootProps,
      "defaultPlaceholder" | "placeholder" | "hideTimeZone" | "id" | "dir" | "isTimeUnavailable"
    >,
    Pick<TimeFieldRootProps, "stepSnapping"> {
  class?: HTMLAttributes["class"];
}

export type TimePickerInputGroupEmits = Pick<TimeRangeFieldRootEmits, "update:placeholder">;

export interface TimePickerTriggerProps extends PrimitiveProps {
  /** Button style. */
  variant?: ButtonVariants["variant"];
  /** Button size. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export interface TimePickerClearProps extends PrimitiveProps {
  /** Button style. */
  variant?: ButtonVariants["variant"];
  /** Button size. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export type TimePickerContentProps = PopoverContentProps & { class?: HTMLAttributes["class"] };
export type TimePickerContentEmits = PopoverContentEmits;

export interface TimePickerPartProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface TimePickerUnitProps extends TimePickerPartProps {
  /** With `range`, the end of the range that the list sets. */
  type?: TimePickerRangeType;
  /** Name of the list for screen readers, such as `Hours`. */
  label?: string;
}

export type TimePickerHourProps = TimePickerUnitProps;
export type TimePickerMinuteProps = TimePickerUnitProps;
export type TimePickerSecondProps = TimePickerUnitProps;
export type TimePickerPeriodProps = TimePickerUnitProps;

export interface TimePickerColumnItem {
  /** What `update:modelValue` sends. */
  value: number | string;
  /** Text of the item. */
  label: string;
  /** The item cannot be picked. */
  disabled?: boolean;
}

export interface TimePickerColumnProps extends TimePickerPartProps {
  /** The items. Each has `value`, `label`, and `disabled`. */
  items: TimePickerColumnItem[];
  /** Value of the selected item. */
  modelValue?: number | string;
  /** Name of the list for screen readers. */
  label?: string;
}

export type TimePickerColumnEmits = {
  /** An item was picked. */
  "update:modelValue": [value: number | string];
};

export type TimePickerRootContext = {
  /** `""` or `HH:mm` or `HH:mm:ss`. With `range`, the start. */
  value: TimePickerValue;
  /** `value` as numbers, or `null` while a part is empty. */
  time: TimeParts | null;
  range: boolean;
  allowWrap: boolean;
  /** Both ends. Without `range`, `start` is the value and `end` is `""`. */
  values: TimePickerRangeValue;
  /** `values` as numbers. */
  times: Record<TimePickerRangeType, TimeParts | null>;
  /** Earliest and latest time of each end. */
  limits: Record<TimePickerRangeType, { min?: TimePickerValue; max?: TimePickerValue }>;
  open: boolean;
  disabled: boolean;
  readonly: boolean;
  invalid: boolean;
  required: boolean;
  disableAnimation: boolean;
  showSeconds: boolean;
  hourCycle: TimePickerHourCycle;
  hourStep: number;
  minuteStep: number;
  secondStep: number;
  min?: TimePickerValue;
  max?: TimePickerValue;
  /** The locale that formats the field and the lists. */
  locale: string;
  name?: string;
  openOnFocus: boolean;
  inputGroupClickAction: TimePickerGroupClickAction;
  /** True when the list was opened by focus, so focus must stay in the field. */
  openedViaFocus: boolean;
  labelId: string;
  contentId: string;
  /** Sets one part of the time, and keeps the time between `min` and `max`. */
  setPart: (
    part: TimePickerPart,
    value: number | TimePickerPeriodValue,
    type?: TimePickerRangeType,
  ) => void;
  /** Sets the time. With `range`, `type` picks the end, `start` by default. */
  setValue: (value: TimePickerValue, type?: TimePickerRangeType) => void;
  /** Sets both ends of a range. */
  setRange: (value: TimePickerRangeValue) => void;
  /** Removes the time, or both ends of the range. */
  clear: () => void;
  setOpen: (open: boolean, viaFocus?: boolean) => void;
};

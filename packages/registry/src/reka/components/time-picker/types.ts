import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { PopoverContentEmits, PopoverContentProps, PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import type { TimeParts } from "./utils";

export type TimePickerHourCycle = 12 | 24;
export type TimePickerPart = "hour" | "minute" | "second" | "period";
export type TimePickerPeriodValue = "AM" | "PM";
export type TimePickerGroupClickAction = "focus" | "open";

/** A time as text: `HH:mm`, or `HH:mm:ss` when `showSeconds` is on. Always 24-hour. */
export type TimePickerValue = string;

export interface TimePickerProps extends PrimitiveProps {
  /** Time as `HH:mm` or `HH:mm:ss`, 24-hour. Empty string for no time. Use with `v-model`. */
  modelValue?: TimePickerValue;
  /** Time at start, when you do not use `v-model`. */
  defaultValue?: TimePickerValue;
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
  /** Add a seconds part. */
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

export type TimePickerEmits = {
  "update:modelValue": [value: TimePickerValue];
  "update:open": [open: boolean];
};

export interface TimePickerLabelProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface TimePickerInputGroupProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface TimePickerTriggerProps extends PrimitiveProps {
  /** Button style. */
  variant?: ButtonVariants["variant"];
  /** Button size. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export interface TimePickerClearProps extends PrimitiveProps {
  variant?: ButtonVariants["variant"];
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export type TimePickerContentProps = PopoverContentProps & { class?: HTMLAttributes["class"] };
export type TimePickerContentEmits = PopoverContentEmits;

export interface TimePickerPartProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export type TimePickerHourProps = TimePickerPartProps;
export type TimePickerMinuteProps = TimePickerPartProps;
export type TimePickerSecondProps = TimePickerPartProps;
export type TimePickerPeriodProps = TimePickerPartProps;

export interface TimePickerColumnItem {
  value: number | string;
  label: string;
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
  "update:modelValue": [value: number | string];
};

export type TimePickerRootContext = {
  /** `""` or `HH:mm` or `HH:mm:ss`. */
  value: TimePickerValue;
  /** `value` as numbers, or `null` while a part is empty. */
  time: TimeParts | null;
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
  setPart: (part: TimePickerPart, value: number | TimePickerPeriodValue) => void;
  setValue: (value: TimePickerValue) => void;
  setOpen: (open: boolean, viaFocus?: boolean) => void;
};

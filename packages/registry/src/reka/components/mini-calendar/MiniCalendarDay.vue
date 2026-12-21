<script setup lang="ts">
import { DateFormatter, getLocalTimeZone, isToday, toCalendarDate } from "@internationalized/date";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { DateValue } from "reka-ui";
import { ToggleGroupItem, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { useMiniCalendarContext } from "./context";
import type { MiniCalendarDayProps } from "./types";

const props = defineProps<MiniCalendarDayProps>();

defineSlots<{
  /** Replaces the month and the day number. */
  default?: (props: {
    /** The day. */
    date: DateValue;
    /** The short month name, such as `Dec`. */
    month: string;
    /** The short weekday name, such as `Sat`. */
    weekday: string;
    /** True on the selected day. */
    selected: boolean;
    /** True on today. */
    today: boolean;
  }) => unknown;
}>();

const { selected, locale, isDisabled } = useMiniCalendarContext();
const forwarded = useForwardProps(reactiveOmit(props, "date", "class", "disabled"));

const key = computed(() => toCalendarDate(props.date).toString());
const today = computed(() => isToday(props.date, getLocalTimeZone()));
// `calendar` keeps the names in step with `date.day`, such as in `ar-SA`.
const format = (options: Intl.DateTimeFormatOptions) =>
  new DateFormatter(locale.value, { calendar: props.date.calendar.identifier, ...options }).format(
    props.date.toDate(getLocalTimeZone()),
  );
</script>

<template>
  <ToggleGroupItem
    v-bind="forwarded"
    :value="key"
    :disabled="disabled || isDisabled(date)"
    :aria-current="today ? 'date' : undefined"
    data-slot="mini-calendar-day"
    :data-today="today ? '' : undefined"
    :class="
      cn(
        'relative flex w-12 min-w-0 cursor-pointer flex-col items-center gap-0.5 rounded-lg py-2 outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-today:after:absolute data-today:after:bottom-1 data-today:after:size-1 data-today:after:rounded-full data-today:after:bg-current',
        props.class,
      )
    "
  >
    <slot
      :date="date"
      :month="format({ month: 'short' })"
      :weekday="format({ weekday: 'short' })"
      :selected="selected === key"
      :today="today"
    >
      <span class="text-xs uppercase opacity-70">{{ format({ month: "short" }) }}</span>
      <span class="text-base font-medium tabular-nums">{{ date.day }}</span>
    </slot>
    <!-- Not an `aria-label`: the name must start with the text on screen, also of a custom slot. -->
    <span class="sr-only">{{ format({ dateStyle: "full" }) }}</span>
  </ToggleGroupItem>
</template>

<script setup lang="ts">
import { DateFormatter, getLocalTimeZone, toCalendarDate, today } from "@internationalized/date";
import { cn } from "@sulaf/ui/lib/utils";
import type { DateValue } from "reka-ui";
import { Primitive, useLocale } from "reka-ui";
import { computed, toRef, watch } from "vue";

import { provideMiniCalendarContext } from "./context";
import MiniCalendarDays from "./MiniCalendarDays.vue";
import MiniCalendarNext from "./MiniCalendarNext.vue";
import MiniCalendarPrev from "./MiniCalendarPrev.vue";
import type { MiniCalendarEmits, MiniCalendarProps } from "./types";

const props = withDefaults(defineProps<MiniCalendarProps>(), { as: "div", days: 7 });
defineEmits<MiniCalendarEmits>();

defineSlots<{
  /** Replaces the arrows and the days. */
  default?: (props: {
    /** The days on screen. */
    dates: DateValue[];
  }) => unknown;
}>();

const model = defineModel<DateValue>();
const startModel = defineModel<DateValue>("startDate");

const value = computed(() => model.value ?? props.defaultValue);
const selected = computed(() => value.value && toCalendarDate(value.value).toString());

// Keeps the days on screen inside the limits. The last page ends on `maxValue`.
function clamp(date: DateValue) {
  const latest = props.maxValue?.subtract({ days: props.days - 1 });
  const capped = latest && date.compare(latest) > 0 ? latest : date;
  return props.minValue && capped.compare(props.minValue) < 0 ? props.minValue : capped;
}

const initial = clamp(props.defaultStartDate ?? value.value ?? today(getLocalTimeZone()));
const start = computed(() => startModel.value ?? initial);
const last = computed(() => start.value.add({ days: props.days - 1 }));

// A day picked from outside, such as with a date picker, is brought on screen.
// The watch is on the day, so a new object for the same day does not undo paging.
watch(selected, () => {
  const date = value.value;
  if (!date) return;
  const day = toCalendarDate(date);
  if (day.compare(toCalendarDate(start.value)) < 0 || day.compare(toCalendarDate(last.value)) > 0)
    startModel.value = clamp(date);
});

const prevDisabled = computed(
  () => props.disabled || Boolean(props.minValue && start.value.compare(props.minValue) <= 0),
);
const nextDisabled = computed(
  () => props.disabled || Boolean(props.maxValue && last.value.compare(props.maxValue) >= 0),
);

function page(direction: 1 | -1) {
  if (direction > 0 ? nextDisabled.value : prevDisabled.value) return;
  startModel.value = clamp(start.value.add({ days: direction * (props.step ?? props.days) }));
}

const dates = computed(() =>
  Array.from({ length: props.days }, (_, index) => start.value.add({ days: index })),
);
const locale = useLocale(toRef(props, "locale"));

// Read out after paging, because the arrows keep the focus.
const range = computed(() => {
  const zone = getLocalTimeZone();
  return new DateFormatter(locale.value, {
    calendar: start.value.calendar.identifier,
    month: "long",
    day: "numeric",
  }).formatRange(start.value.toDate(zone), last.value.toDate(zone));
});

provideMiniCalendarContext({
  dates,
  selected,
  locale,
  prevDisabled,
  nextDisabled,
  isDisabled: (date) =>
    Boolean(
      props.disabled ||
      (props.minValue && date.compare(props.minValue) < 0) ||
      (props.maxValue && date.compare(props.maxValue) > 0) ||
      props.isDateDisabled?.(date),
    ),
  select: (date) => (model.value = date),
  page,
});
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    role="group"
    aria-label="Mini calendar"
    data-slot="mini-calendar"
    :data-disabled="disabled ? '' : undefined"
    :class="cn('flex w-fit max-w-full items-center gap-2 rounded-xl bg-muted/40 p-2', props.class)"
  >
    <slot :dates="dates">
      <MiniCalendarPrev />
      <MiniCalendarDays />
      <MiniCalendarNext />
    </slot>
    <span class="sr-only" aria-live="polite">{{ range }}</span>
  </Primitive>
</template>

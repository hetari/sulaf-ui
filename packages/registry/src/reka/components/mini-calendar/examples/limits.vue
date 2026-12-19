<script setup lang="ts">
import { getDayOfWeek, getLocalTimeZone, today } from "@internationalized/date";
import type { MiniCalendarProps } from "@sulaf/registry/reka/components/mini-calendar";
import type { DateValue } from "reka-ui";

const props = withDefaults(defineProps<MiniCalendarProps>(), {
  minValue: () => today(getLocalTimeZone()),
  maxValue: () => today(getLocalTimeZone()).add({ weeks: 3 }),
  defaultStartDate: () => today(getLocalTimeZone()),
  // Weekends: Sunday is 0 and Saturday is 6 in the US week.
  isDateDisabled: (date: DateValue) => [0, 6].includes(getDayOfWeek(date, "en-US")),
});
</script>

<template>
  <MiniCalendar v-bind="props" />
</template>

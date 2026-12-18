<script setup lang="ts">
import { CalendarDate } from "@internationalized/date";
import type { YearPickerProps } from "@sulaf/registry/reka/components/year-picker";

const props = withDefaults(defineProps<YearPickerProps>(), {
  range: false,
  disabled: false,
  readonly: false,
  defaultPlaceholder: () => new CalendarDate(2026, 1, 1),
  minValue: () => new CalendarDate(2018, 1, 1),
  maxValue: () => new CalendarDate(2032, 12, 31),
  isYearUnavailable: () => (date: { year: number }) => date.year % 4 === 0,
});
</script>

<template>
  <YearPicker v-bind="props" />
</template>

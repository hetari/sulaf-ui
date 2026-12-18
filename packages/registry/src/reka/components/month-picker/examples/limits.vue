<script setup lang="ts">
import { getLocalTimeZone, today } from "@internationalized/date";
import type { MonthPickerProps } from "@sulaf/registry/reka/components/month-picker";
import type { DateValue } from "reka-ui";

const now = today(getLocalTimeZone());

const props = withDefaults(defineProps<MonthPickerProps>(), {
  minValue: () => today(getLocalTimeZone()).subtract({ months: 6 }),
  maxValue: () => today(getLocalTimeZone()).add({ months: 18 }),
  disabled: false,
  readonly: false,
  preventDeselect: false,
});

const isBooked = (date: DateValue) => [2, 3].includes((date.month - now.month + 12) % 12);
</script>

<template>
  <MonthPicker v-bind="props" :is-month-unavailable="isBooked" />
</template>

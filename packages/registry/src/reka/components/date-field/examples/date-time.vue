<script setup lang="ts">
import { CalendarDateTime } from "@internationalized/date";
import type { DateFieldProps } from "@sulaf/registry/reka/components/date-field";

const props = withDefaults(defineProps<DateFieldProps<false>>(), {
  modelValue: undefined,
  placeholder: undefined,
  isDateUnavailable: undefined,
  defaultValue: () => new CalendarDateTime(2026, 3, 12, 9, 30),
  granularity: "minute",
});
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <Label id="date-field-time">Appointment</Label>
    <DateField v-bind="props" :range="false" aria-labelledby="date-field-time" />
  </div>
</template>

<script setup lang="ts">
import { CalendarDate } from "@internationalized/date";
import type { DateFieldProps } from "@sulaf/registry/reka/components/date-field";

const props = withDefaults(defineProps<DateFieldProps<false>>(), {
  modelValue: undefined,
  placeholder: undefined,
  isDateUnavailable: undefined,
  defaultValue: () => new CalendarDate(2026, 3, 12),
  locale: "de-DE",
});
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <Label id="date-field-locale">Datum</Label>
    <DateField v-bind="props" :range="false" aria-labelledby="date-field-locale" />
  </div>
</template>

<script setup lang="ts">
import { CalendarDate, isWeekend } from "@internationalized/date";
import type { DateFieldProps } from "@sulaf/registry/reka/components/date-field";
import type { DateValue } from "reka-ui";
import { shallowRef } from "vue";

const props = withDefaults(defineProps<DateFieldProps<false> & { weekends?: boolean }>(), {
  modelValue: undefined,
  placeholder: undefined,
  minValue: () => new CalendarDate(2026, 1, 1),
  maxValue: () => new CalendarDate(2026, 12, 31),
  weekends: false,
  isDateUnavailable: undefined,
});

const date = shallowRef<DateValue | undefined>(new CalendarDate(2026, 3, 14));

function unavailable(day: DateValue) {
  return !props.weekends && isWeekend(day, props.locale ?? "en-US");
}
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <Label id="date-field-limits">Delivery date</Label>
    <DateField
      v-bind="props"
      v-model="date"
      :range="false"
      :is-date-unavailable="unavailable"
      aria-labelledby="date-field-limits"
    >
      <template #default="{ isInvalid }">
        <span v-if="isInvalid" class="pe-1.5 text-xs text-destructive">Not available</span>
      </template>
    </DateField>
    <p class="text-xs text-muted-foreground">
      {{ props.weekends ? "A day in 2026" : "A weekday in 2026" }}
    </p>
  </div>
</template>

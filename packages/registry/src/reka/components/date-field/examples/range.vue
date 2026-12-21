<script setup lang="ts">
import { CalendarDate } from "@internationalized/date";
import type { DateFieldProps } from "@sulaf/registry/reka/components/date-field";
import type { DateRange } from "reka-ui";
import { shallowRef } from "vue";

const props = withDefaults(defineProps<DateFieldProps<true>>(), {
  range: true,
  modelValue: undefined,
  placeholder: undefined,
  isDateUnavailable: undefined,
  separator: "–",
  startLabel: "Check-in",
  endLabel: "Check-out",
});

const stay = shallowRef<DateRange>({
  start: new CalendarDate(2026, 3, 12),
  end: new CalendarDate(2026, 3, 18),
});
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <Label id="date-field-range">Stay</Label>
    <DateField v-bind="props" v-model="stay" range aria-labelledby="date-field-range" />
    <p class="text-xs text-muted-foreground tabular-nums">
      {{ stay.start?.toString() ?? "No start" }} to {{ stay.end?.toString() ?? "no end" }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerPeriodProps, TimePickerPeriodValue } from "./types";
import { getPeriodLabels, overlapsRange, parseTime, to12Hour } from "./utils";

const props = defineProps<TimePickerPeriodProps>();
const context = useTimePickerContext();

const time = computed(() => parseTime(context.value));

const items = computed<TimePickerColumnItem[]>(() => {
  const labels = getPeriodLabels(context.locale);
  return (["AM", "PM"] as const).map((period) => {
    const start = period === "AM" ? 0 : 12 * 3600;
    return {
      value: period,
      label: labels[period],
      disabled: !overlapsRange(start, start + 12 * 3600 - 1, context.min, context.max),
    };
  });
});
</script>

<template>
  <!-- Only a 12-hour cycle has a period, so this part is safe to keep in any layout. -->
  <TimePickerColumn
    v-if="context.hourCycle === 12"
    v-bind="props"
    :items="items"
    :model-value="time ? to12Hour(time.hour).period : undefined"
    label="AM or PM"
    class="w-14"
    data-slot="time-picker-period"
    @update:model-value="context.setPart('period', $event as TimePickerPeriodValue)"
  />
</template>

<script setup lang="ts">
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerHourProps } from "./types";
import { formatNumber, overlapsRange, parseTime, steps, to12Hour, to24Hour } from "./utils";

const props = defineProps<TimePickerHourProps>();
const context = useTimePickerContext();

const time = computed(() => parseTime(context.value));
const is12Hour = computed(() => context.hourCycle === 12);

const items = computed<TimePickerColumnItem[]>(() => {
  const allowed = steps(24, context.hourStep);
  const period = time.value ? to12Hour(time.value.hour).period : "AM";
  const hours = is12Hour.value
    ? Array.from({ length: 12 }, (_, i) => i + 1).filter((hour12) =>
        allowed.some((hour24) => hour24 % 12 === hour12 % 12),
      )
    : allowed;
  return hours.map((hour) => {
    const hour24 = is12Hour.value ? to24Hour(hour, period) : hour;
    return {
      value: hour,
      label: formatNumber(context.locale, hour),
      disabled: !overlapsRange(hour24 * 3600, hour24 * 3600 + 3599, context.min, context.max),
    };
  });
});

const selected = computed(() => {
  if (!time.value) return undefined;
  return is12Hour.value ? to12Hour(time.value.hour).hour : time.value.hour;
});
</script>

<template>
  <TimePickerColumn
    v-bind="props"
    :items="items"
    :model-value="selected"
    label="Hours"
    data-slot="time-picker-hour"
    @update:model-value="context.setPart('hour', $event as number)"
  />
</template>

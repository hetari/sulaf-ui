<script setup lang="ts">
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerMinuteProps } from "./types";
import { formatNumber, overlapsRange, parseTime, steps } from "./utils";

const props = defineProps<TimePickerMinuteProps>();
const context = useTimePickerContext();

const time = computed(() => parseTime(context.value));

const items = computed<TimePickerColumnItem[]>(() =>
  steps(60, context.minuteStep).map((minute) => {
    // Without an hour there is no way to tell if a minute is out of range.
    const start = time.value ? time.value.hour * 3600 + minute * 60 : 0;
    return {
      value: minute,
      label: formatNumber(context.locale, minute),
      disabled: time.value
        ? !overlapsRange(start, start + (context.showSeconds ? 59 : 0), context.min, context.max)
        : false,
    };
  }),
);
</script>

<template>
  <TimePickerColumn
    v-bind="props"
    :items="items"
    :model-value="time?.minute"
    label="Minutes"
    data-slot="time-picker-minute"
    @update:model-value="context.setPart('minute', $event as number)"
  />
</template>

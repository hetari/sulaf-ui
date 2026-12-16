<script setup lang="ts">
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import TimePickerColumn from "./TimePickerColumn.vue";
import type { TimePickerColumnItem, TimePickerSecondProps } from "./types";
import { formatNumber, isInRange, parseTime, steps } from "./utils";

const props = defineProps<TimePickerSecondProps>();
const context = useTimePickerContext();

const time = computed(() => parseTime(context.value));

const items = computed<TimePickerColumnItem[]>(() =>
  steps(60, context.secondStep).map((second) => ({
    value: second,
    label: formatNumber(context.locale, second),
    disabled: time.value ? !isInRange({ ...time.value, second }, context.min, context.max) : false,
  })),
);
</script>

<template>
  <TimePickerColumn
    v-bind="props"
    :items="items"
    :model-value="time?.second"
    label="Seconds"
    data-slot="time-picker-second"
    @update:model-value="context.setPart('second', $event as number)"
  />
</template>

<script setup lang="ts">
import { getLocalTimeZone, today } from "@internationalized/date";
import type { MonthPickerProps } from "@sulaf/registry/reka/components/month-picker";
import type { DateRange } from "reka-ui";
import { shallowRef } from "vue";

const props = withDefaults(defineProps<MonthPickerProps>(), {
  range: true,
  disabled: false,
  readonly: false,
  preventDeselect: false,
  allowNonContiguousRanges: false,
});

const start = today(getLocalTimeZone()).set({ day: 1 });
const value = shallowRef<DateRange>({ start, end: start.add({ months: 3 }) });
</script>

<template>
  <MonthPicker v-bind="props" v-model="value" range />
</template>

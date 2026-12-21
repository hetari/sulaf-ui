<script setup lang="ts">
import type { DateFieldProps } from "@sulaf/registry/reka/components/date-field";

const props = withDefaults(defineProps<DateFieldProps>(), {
  range: false,
  modelValue: undefined,
  placeholder: undefined,
  isDateUnavailable: undefined,
  separator: "–",
  startLabel: "Start date",
  endLabel: "End date",
});
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <Label id="date-field-basic">{{ props.range ? "Stay" : "Date of birth" }}</Label>
    <DateField v-bind="props" aria-labelledby="date-field-basic" />
  </div>
</template>

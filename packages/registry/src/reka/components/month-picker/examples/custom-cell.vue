<script setup lang="ts">
import type { MonthPickerProps } from "@sulaf/registry/reka/components/month-picker";

const props = withDefaults(defineProps<MonthPickerProps>(), {
  disabled: false,
  readonly: false,
  preventDeselect: false,
});

const bills = [42, 38, 51, 47, 55, 60, 64, 58, 49, 45, 40, 52];
</script>

<template>
  <MonthPicker v-bind="props">
    <MonthPickerHeader />
    <MonthPickerGrid v-slot="{ month, monthValue }">
      <span class="flex flex-col items-center leading-tight">
        {{ monthValue }}
        <span class="text-xs tabular-nums opacity-80">${{ bills[month.month - 1] }}</span>
      </span>
    </MonthPickerGrid>
  </MonthPicker>
</template>

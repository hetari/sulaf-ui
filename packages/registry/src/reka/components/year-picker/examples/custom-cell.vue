<script setup lang="ts">
import type { YearPickerProps } from "@sulaf/registry/reka/components/year-picker";

const props = withDefaults(defineProps<YearPickerProps>(), {
  range: false,
  disabled: false,
  readonly: false,
  yearsPerPage: 8,
});
</script>

<template>
  <YearPicker v-bind="props">
    <YearPickerHeader>
      <YearPickerHeading />
      <div class="flex gap-1">
        <YearPickerPrev />
        <YearPickerNext />
      </div>
    </YearPickerHeader>
    <YearPickerGrid v-slot="{ yearValue, today }">
      <span class="flex flex-col leading-none">
        {{ yearValue }}
        <span v-if="today" class="text-xs">Now</span>
      </span>
    </YearPickerGrid>
  </YearPicker>
</template>

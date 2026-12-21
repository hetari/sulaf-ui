<script setup lang="ts">
import type { YearPickerProps } from "@sulaf/registry/reka/components/year-picker";

const props = withDefaults(defineProps<YearPickerProps>(), {
  range: true,
  disabled: false,
  readonly: false,
  preventDeselect: false,
  allowNonContiguousRanges: false,
  maximumYears: 6,
  yearsPerPage: 12,
});
</script>

<template>
  <YearPicker v-bind="props" />
</template>

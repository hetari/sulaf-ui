<script setup lang="ts">
import type { YearPickerProps } from "@sulaf/registry/reka/components/year-picker";

const props = withDefaults(defineProps<YearPickerProps>(), {
  range: false,
  multiple: false,
  disabled: false,
  readonly: false,
  preventDeselect: false,
  yearsPerPage: 12,
});
</script>

<template>
  <!-- `multiple` changes the shape of the value, so the picker starts again. -->
  <YearPicker v-bind="props" :key="String(props.multiple)" />
</template>

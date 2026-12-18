<script setup lang="ts">
import type { MonthPickerProps } from "@sulaf/registry/reka/components/month-picker";

const props = withDefaults(defineProps<MonthPickerProps>(), {
  range: false,
  multiple: false,
  disabled: false,
  readonly: false,
  preventDeselect: false,
});
</script>

<template>
  <!-- `multiple` changes the shape of the value, so the picker starts again. -->
  <MonthPicker v-bind="props" :key="String(props.multiple)" />
</template>

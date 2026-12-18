<script setup lang="ts">
import type { YearPickerProps } from "@sulaf/registry/reka/components/year-picker";
import { Button } from "@sulaf/ui/components/ui/button";
import { shallowRef, watch } from "vue";

const props = withDefaults(defineProps<YearPickerProps>(), {
  range: false,
  multiple: true,
  disabled: false,
  readonly: false,
});

const value = shallowRef<YearPickerProps["modelValue"]>();
// A range and a list have other shapes, so start again when the mode changes.
watch(
  () => [props.range, props.multiple],
  () => (value.value = undefined),
);

function label() {
  const current = value.value;
  if (!current) return "No year";
  if (Array.isArray(current)) return current.map((date) => date.year).join(", ");
  if ("start" in current) return `${current.start?.year ?? ""} to ${current.end?.year ?? ""}`;
  return String(current.year);
}
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <YearPicker v-bind="props" v-model="value" />
    <p class="text-sm text-muted-foreground tabular-nums" role="status">{{ label() }}</p>
    <Button variant="ghost" size="sm" @click="value = undefined">Clear</Button>
  </div>
</template>

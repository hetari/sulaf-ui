<script setup lang="ts">
import type { CircularProgressProps } from "@sulaf/registry/reka/components/circular-progress";

type Props = CircularProgressProps & {
  /** @preview min=0 max=100 step=1 */
  modelValue?: number;
};

const props = withDefaults(defineProps<Props>(), {
  modelValue: 70,
  max: 100,
  size: 80,
  thickness: 8,
});

const themes = [
  { label: "Upload", range: "stroke-chart-1", text: "text-chart-1" },
  { label: "Storage", range: "stroke-chart-2", text: "text-chart-2" },
  { label: "Battery", range: "stroke-destructive", text: "text-destructive" },
];
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-4">
    <CircularProgress
      v-for="theme in themes"
      :key="theme.label"
      v-bind="props"
      :aria-label="theme.label"
    >
      <CircularProgressIndicator>
        <CircularProgressTrack />
        <CircularProgressRange :class="theme.range" />
      </CircularProgressIndicator>
      <CircularProgressValueText :class="theme.text" />
    </CircularProgress>
  </div>
</template>

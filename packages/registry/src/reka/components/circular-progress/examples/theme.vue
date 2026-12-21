<script setup lang="ts">
import type { CircularProgressProps } from "@sulaf/registry/reka/components/circular-progress";

type Props = CircularProgressProps & {
  /** @preview min=0 max=100 step=1 */
  modelValue?: number;
};

const props = withDefaults(defineProps<Props>(), {
  modelValue: 75,
  max: 100,
  size: 80,
  thickness: 8,
});

const themes = [
  { label: "Default", color: "text-foreground" },
  { label: "Primary", color: "text-primary" },
  { label: "Muted", color: "text-muted-foreground" },
  { label: "Destructive", color: "text-destructive" },
  { label: "Chart 1", color: "text-chart-1" },
  { label: "Chart 2", color: "text-chart-2" },
  { label: "Chart 3", color: "text-chart-3" },
  { label: "Chart 4", color: "text-chart-4" },
];
</script>

<template>
  <div class="grid grid-cols-2 gap-6 sm:grid-cols-4">
    <div v-for="theme in themes" :key="theme.label" class="flex flex-col items-center gap-2">
      <CircularProgress v-bind="props" :class="theme.color" :aria-label="theme.label">
        <CircularProgressIndicator>
          <CircularProgressTrack />
          <CircularProgressRange />
        </CircularProgressIndicator>
        <CircularProgressValueText :class="theme.color" />
      </CircularProgress>
      <div class="text-sm font-medium">{{ theme.label }}</div>
      <div class="text-xs text-muted-foreground">{{ props.modelValue }}% complete</div>
    </div>
  </div>
</template>

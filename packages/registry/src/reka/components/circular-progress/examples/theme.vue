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
  { label: "Default", ring: "text-foreground", text: "text-foreground" },
  { label: "Success", ring: "text-green-500", text: "text-green-300" },
  { label: "Warning", ring: "text-amber-500", text: "text-amber-300" },
  { label: "Destructive", ring: "text-destructive", text: "text-red-300" },
  { label: "Purple", ring: "text-purple-500", text: "text-purple-300" },
  { label: "Orange", ring: "text-orange-500", text: "text-orange-300" },
  { label: "Blue", ring: "text-blue-500", text: "text-blue-300" },
  { label: "Pink", ring: "text-pink-500", text: "text-pink-300" },
];
</script>

<template>
  <div class="grid grid-cols-2 gap-6 sm:grid-cols-4">
    <div v-for="theme in themes" :key="theme.label" class="flex flex-col items-center gap-2">
      <CircularProgress v-bind="props" :class="theme.ring" :aria-label="theme.label">
        <CircularProgressIndicator>
          <CircularProgressTrack />
          <CircularProgressRange />
        </CircularProgressIndicator>
        <CircularProgressValueText :class="theme.text" />
      </CircularProgress>
      <div class="text-sm font-medium">{{ theme.label }}</div>
      <div class="text-xs text-muted-foreground">{{ props.modelValue }}% complete</div>
    </div>
  </div>
</template>

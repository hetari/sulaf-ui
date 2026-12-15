<script setup lang="ts">
import type { CircularProgressProps } from "@sulaf/registry/reka/components/circular-progress";

type Props = CircularProgressProps & {
  /** @preview min=0 max=100 step=1 */
  modelValue?: number;
};

const props = withDefaults(defineProps<Props>(), {
  modelValue: 60,
  max: 100,
  size: 96,
  thickness: 8,
});
</script>

<template>
  <CircularProgress v-bind="props" aria-label="Progress">
    <CircularProgressIndicator>
      <CircularProgressTrack />
      <CircularProgressRange />
    </CircularProgressIndicator>
    <CircularProgressValueText class="text-lg" />
  </CircularProgress>
</template>

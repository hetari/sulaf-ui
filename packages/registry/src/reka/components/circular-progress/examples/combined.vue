<script setup lang="ts">
import type { CircularProgressCombinedProps } from "@sulaf/registry/reka/components/circular-progress";

type Props = CircularProgressCombinedProps & {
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
  <CircularProgressCombined v-bind="props" aria-label="Progress">
    <CircularProgressValueText class="text-lg" />
  </CircularProgressCombined>
</template>

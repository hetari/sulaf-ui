<script setup lang="ts">
import type { CircularProgressProps } from "@sulaf/registry/reka/components/circular-progress";

const props = withDefaults(defineProps<CircularProgressProps>(), { size: 48, thickness: 4 });
</script>

<template>
  <CircularProgress v-bind="props" :model-value="null" aria-label="Loading">
    <CircularProgressIndicator>
      <CircularProgressTrack />
      <CircularProgressRange />
    </CircularProgressIndicator>
  </CircularProgress>
</template>

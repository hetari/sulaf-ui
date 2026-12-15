<script setup lang="ts">
import type { CircularProgressProps } from "@sulaf/registry/reka/components/circular-progress";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit, useIntervalFn } from "@vueuse/core";
import { ref } from "vue";

type Props = CircularProgressProps & {
  /** Amount added on each tick. @preview min=1 max=25 step=1 */
  step?: number;
};

const props = withDefaults(defineProps<Props>(), {
  step: 5,
  max: 100,
  size: 96,
  thickness: 8,
});
const progress = reactiveOmit(props, "step");

const value = ref(0);
const { isActive, pause, resume } = useIntervalFn(
  () => {
    value.value = Math.min(props.max, value.value + props.step);
    if (value.value === props.max) pause();
  },
  300,
  { immediate: false },
);

function start() {
  value.value = 0;
  resume();
}
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <CircularProgress
      v-bind="progress"
      :model-value="Math.min(value, props.max)"
      aria-label="Upload"
    >
      <CircularProgressIndicator>
        <CircularProgressTrack />
        <CircularProgressRange />
      </CircularProgressIndicator>
      <CircularProgressValueText class="text-lg" />
    </CircularProgress>
    <Button size="sm" variant="outline" :disabled="isActive" @click="start">Start upload</Button>
  </div>
</template>

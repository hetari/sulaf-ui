<script setup lang="ts">
import type { CircularProgressProps } from "@sulaf/registry/reka/components/circular-progress";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { ref } from "vue";

type Props = CircularProgressProps & {
  /** @preview min=0 max=100 step=1 */
  modelValue?: number;
};

const props = withDefaults(defineProps<Props>(), {
  modelValue: 25,
  max: 100,
  size: 96,
  thickness: 8,
  disableAnimation: true,
});
const progress = reactiveOmit(props, "modelValue");

const flipped = ref(false);
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div class="flex items-center gap-6">
      <CircularProgress
        v-bind="progress"
        :model-value="flipped ? props.max - props.modelValue : props.modelValue"
        aria-label="Progress"
      >
        <CircularProgressIndicator>
          <CircularProgressTrack />
          <CircularProgressRange />
        </CircularProgressIndicator>
        <CircularProgressValueText class="text-lg" />
      </CircularProgress>
      <CircularProgress v-bind="progress" :model-value="null" aria-label="Loading">
        <CircularProgressIndicator>
          <CircularProgressTrack />
          <CircularProgressRange />
        </CircularProgressIndicator>
      </CircularProgress>
    </div>
    <Button size="sm" variant="outline" @click="flipped = !flipped">Change value</Button>
  </div>
</template>

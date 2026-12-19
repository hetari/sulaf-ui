<script setup lang="ts">
import type { CircularProgressProps } from "@sulaf/registry/reka/components/circular-progress";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit, useIntervalFn, useTimeoutFn } from "@vueuse/core";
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

const value = ref<number | null>(0);
const { isActive, pause, resume } = useIntervalFn(
  () => {
    value.value = Math.min(props.max, (value.value ?? 0) + props.step);
    if (value.value === props.max) pause();
  },
  300,
  { immediate: false },
);

// The size of the upload is not known for the first moment.
const { isPending, start: connect } = useTimeoutFn(resume, 1400, { immediate: false });

function start() {
  if (isPending.value || isActive.value) return;
  value.value = null;
  connect();
}
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <CircularProgress
      v-bind="progress"
      :model-value="value === null ? null : Math.min(value, props.max)"
      aria-label="Upload"
    >
      <CircularProgressIndicator>
        <CircularProgressTrack />
        <CircularProgressRange />
      </CircularProgressIndicator>
      <CircularProgressValueText class="text-lg" />
    </CircularProgress>
    <!-- `disabled` would drop focus, so the button only says it is disabled. -->
    <Button
      size="sm"
      variant="outline"
      :aria-disabled="isPending || isActive"
      class="aria-disabled:opacity-50"
      @click="start"
    >
      Start upload
    </Button>
  </div>
</template>

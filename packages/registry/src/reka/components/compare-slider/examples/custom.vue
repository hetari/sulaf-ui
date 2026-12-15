<script setup lang="ts">
import type { CompareSliderProps } from "@sulaf/registry/reka/components/compare-slider";
import { reactiveOmit } from "@vueuse/core";

type Props = CompareSliderProps & {
  /** Label on the start side. */
  beforeLabel?: string;
  /** Label on the end side. */
  afterLabel?: string;
};

const props = withDefaults(defineProps<Props>(), {
  defaultValue: 50,
  step: 1,
  orientation: "horizontal",
  dir: "ltr",
  beforeLabel: "Free",
  afterLabel: "Pro",
});
const slider = reactiveOmit(props, "beforeLabel", "afterLabel");
</script>

<template>
  <!-- The key restarts the preview, because `defaultValue` is read only at start. -->
  <CompareSlider :key="props.defaultValue" v-bind="slider" class="max-w-lg border">
    <CompareSliderBefore class="flex items-center justify-center bg-muted">
      <p class="text-3xl font-bold text-muted-foreground">5 projects</p>
      <CompareSliderLabel>{{ props.beforeLabel }}</CompareSliderLabel>
    </CompareSliderBefore>
    <CompareSliderAfter class="flex items-center justify-center bg-primary">
      <p class="text-3xl font-bold text-primary-foreground">Unlimited</p>
      <CompareSliderLabel>{{ props.afterLabel }}</CompareSliderLabel>
    </CompareSliderAfter>
    <CompareSliderHandle class="bg-ring">
      <span
        class="h-10 w-2 rounded-full border-2 border-ring bg-background ring-ring/50 group-focus-visible:ring-3"
        :class="props.orientation === 'vertical' && 'h-2 w-10'"
      />
    </CompareSliderHandle>
  </CompareSlider>
</template>

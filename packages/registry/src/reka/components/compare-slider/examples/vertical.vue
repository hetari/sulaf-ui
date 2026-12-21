<script setup lang="ts">
import type { CompareSliderProps } from "@sulaf/registry/reka/components/compare-slider";
import { reactiveOmit } from "@vueuse/core";

type Props = CompareSliderProps & {
  /** Image on the start side. */
  before?: string;
  /** Image on the end side. */
  after?: string;
};

const props = withDefaults(defineProps<Props>(), {
  defaultValue: 50,
  step: 1,
  orientation: "vertical",
  dir: "ltr",
  before: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
  after: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
});
const slider = reactiveOmit(props, "before", "after");
</script>

<template>
  <!-- The key restarts the preview, because `defaultValue` is read only at start. -->
  <CompareSlider :key="props.defaultValue" v-bind="slider" class="max-w-lg">
    <CompareSliderBefore>
      <img :src="props.before" alt="Living room in black and white" class="grayscale" />
      <CompareSliderLabel />
    </CompareSliderBefore>
    <CompareSliderAfter>
      <img :src="props.after" alt="Living room in color" />
      <CompareSliderLabel />
    </CompareSliderAfter>
    <CompareSliderHandle />
  </CompareSlider>
</template>

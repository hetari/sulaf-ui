<script setup lang="ts">
import type { CompareSliderProps } from "@sulaf/registry/reka/components/compare-slider";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { ref, watch } from "vue";

type Props = CompareSliderProps & {
  /** Image on the start side. */
  before?: string;
  /** Image on the end side. */
  after?: string;
};

const props = withDefaults(defineProps<Props>(), {
  defaultValue: 50,
  step: 1,
  orientation: "horizontal",
  dir: "ltr",
  disableAnimation: true,
  before: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80",
  after: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80",
});
const slider = reactiveOmit(props, "before", "after", "defaultValue");

const position = ref(props.defaultValue ?? 50);
watch(
  () => props.defaultValue,
  (value) => (position.value = value ?? 50),
);
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <CompareSlider v-bind="slider" v-model="position">
      <CompareSliderBefore>
        <img :src="props.before" alt="City skyline in black and white" class="grayscale" />
      </CompareSliderBefore>
      <CompareSliderAfter>
        <img :src="props.after" alt="City skyline in color" />
      </CompareSliderAfter>
      <CompareSliderHandle />
    </CompareSlider>
    <div class="flex items-center gap-2">
      <Button
        v-for="value in [0, 50, 100]"
        :key="value"
        size="sm"
        variant="outline"
        :disabled="props.disabled"
        @click="position = value"
      >
        {{ value }}%
      </Button>
      <span class="text-sm text-muted-foreground tabular-nums">{{ Math.round(position) }}%</span>
    </div>
  </div>
</template>

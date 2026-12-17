<script setup lang="ts">
import type { AngleSliderProps } from "@sulaf/registry/reka/components/angle-slider";
import { reactiveOmit } from "@vueuse/core";

type Props = AngleSliderProps & {
  /** Text after each value. */
  unit?: string;
};

const props = withDefaults(defineProps<Props>(), {
  unit: "%",
  min: 0,
  max: 100,
  step: 1,
  size: 44,
  thickness: 8,
  startAngle: -90,
  endAngle: 270,
  dir: "ltr",
  defaultValue: () => [70],
});
const slider = reactiveOmit(props, "unit");

const themes = [
  { label: "Hue", range: "stroke-chart-1", thumb: "border-chart-1", text: "text-chart-1" },
  { label: "Tint", range: "stroke-chart-2", thumb: "border-chart-2", text: "text-chart-2" },
  {
    label: "Heat",
    range: "stroke-destructive",
    thumb: "border-destructive",
    text: "text-destructive",
  },
];
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-4">
    <div v-for="theme in themes" :key="theme.label" class="flex flex-col items-center gap-2">
      <p class="text-sm font-medium">{{ theme.label }}</p>
      <AngleSlider v-bind="slider">
        <AngleSliderTrack>
          <AngleSliderRange :class="theme.range" />
        </AngleSliderTrack>
        <AngleSliderThumb :class="theme.thumb" :aria-label="theme.label" />
        <AngleSliderValue :unit="props.unit" :class="theme.text" />
      </AngleSlider>
    </div>
  </div>
</template>

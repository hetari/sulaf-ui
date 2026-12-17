<script setup lang="ts">
import type { AngleSliderProps } from "@sulaf/registry/reka/components/angle-slider";
import { reactiveOmit } from "@vueuse/core";

type Props = AngleSliderProps & {
  /** Text above the dial. */
  label?: string;
  /** Text after each value. */
  unit?: string;
};

const props = withDefaults(defineProps<Props>(), {
  label: "Visible range",
  unit: "°",
  min: 0,
  max: 360,
  step: 5,
  size: 60,
  thickness: 8,
  startAngle: -90,
  endAngle: 270,
  dir: "ltr",
  defaultValue: () => [45, 180],
  minStepsBetweenThumbs: 6,
});
const slider = reactiveOmit(props, "label", "unit");
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <p class="text-sm font-medium">{{ props.label }}</p>
    <AngleSlider v-bind="slider">
      <AngleSliderTrack>
        <AngleSliderRange />
      </AngleSliderTrack>
      <AngleSliderThumb :index="0" :aria-label="`${props.label} start`" />
      <AngleSliderThumb :index="1" :aria-label="`${props.label} end`" />
      <AngleSliderValue :unit="props.unit" class="text-xs" />
    </AngleSlider>
  </div>
</template>

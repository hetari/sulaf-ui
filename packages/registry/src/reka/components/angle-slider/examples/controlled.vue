<script setup lang="ts">
import type { AngleSliderProps } from "@sulaf/registry/reka/components/angle-slider";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { ref } from "vue";

type Props = AngleSliderProps & {
  /** Text above the dial. */
  label?: string;
  /** Text after each value. */
  unit?: string;
};

const props = withDefaults(defineProps<Props>(), {
  label: "Heading",
  unit: "°",
  min: 0,
  max: 360,
  step: 1,
  size: 60,
  thickness: 8,
  startAngle: -90,
  endAngle: 270,
  dir: "ltr",
});
const slider = reactiveOmit(props, "label", "unit");

const angle = ref([45]);
const committed = ref(45);
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <p class="text-sm font-medium">{{ props.label }}</p>
    <AngleSlider v-bind="slider" v-model="angle" @value-commit="committed = $event[0]!">
      <AngleSliderTrack>
        <AngleSliderRange />
      </AngleSliderTrack>
      <AngleSliderThumb :aria-label="props.label" />
      <AngleSliderValue :unit="props.unit" />
    </AngleSlider>
    <p class="text-xs text-muted-foreground">Last commit: {{ committed }}{{ props.unit }}</p>
    <div class="flex gap-2">
      <Button
        v-for="preset in [0, 90, 180]"
        :key="preset"
        size="sm"
        variant="outline"
        :disabled="props.disabled"
        @click="angle = [preset]"
      >
        {{ preset }}{{ props.unit }}
      </Button>
    </div>
  </div>
</template>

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
  label: "Image rotation",
  unit: "°",
  min: 0,
  max: 360,
  step: 1,
  size: 60,
  thickness: 8,
  startAngle: -90,
  endAngle: 270,
  dir: "ltr",
  name: "rotation",
  defaultValue: () => [120],
});
const slider = reactiveOmit(props, "label", "unit");

const sent = ref("");

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement);
  sent.value = String(data.get(props.name));
}
</script>

<template>
  <form class="flex flex-col items-center gap-2" @submit.prevent="onSubmit">
    <p class="text-sm font-medium">{{ props.label }}</p>
    <AngleSlider v-bind="slider">
      <AngleSliderTrack>
        <AngleSliderRange />
      </AngleSliderTrack>
      <AngleSliderThumb :aria-label="props.label" />
      <AngleSliderValue :unit="props.unit" />
    </AngleSlider>
    <Button type="submit" size="sm" :disabled="props.disabled">Save rotation</Button>
    <p v-if="sent" class="text-xs text-muted-foreground">Sent: {{ props.name }}={{ sent }}</p>
  </form>
</template>

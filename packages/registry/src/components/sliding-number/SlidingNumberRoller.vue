<script setup lang="ts">
import { type MotionValue, type SpringOptions, useSpring } from "motion-v";
import { onBeforeUnmount } from "vue";

import SlidingNumberDigit from "./SlidingNumberDigit.vue";

const props = defineProps<{
  units: MotionValue<number>;
  place: number;
  reduce: boolean;
  transition: SpringOptions;
}>();

const digitOf = (value: number) => Math.floor(Math.abs(value) / props.place) % 10;

const position = useSpring(
  digitOf(props.units.getPrevious?.() ?? props.units.get()),
  props.transition,
);

const roll = (value: number) => {
  const digit = digitOf(value);
  if (props.reduce) position.jump(digit);
  else position.set(digit);
};

const off = props.units.on("change", roll);
onBeforeUnmount(off);
roll(props.units.get());
</script>

<template>
  <span
    aria-hidden="true"
    data-slot="sliding-number-roller"
    class="relative inline-block w-[1ch] overflow-x-visible overflow-y-clip leading-none [font-variant-numeric:tabular-nums]"
  >
    <span class="invisible">0</span>
    <SlidingNumberDigit v-for="i in 10" :key="i - 1" :position="position" :digit="i - 1" />
  </span>
</template>

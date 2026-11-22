<script setup lang="ts">
import { type MotionValue, motion, useTransform } from "motion-v";

const props = defineProps<{
  position: MotionValue<number>;
  digit: number;
}>();

const transform = useTransform(props.position, (latest: number) => {
  const current = ((latest % 10) + 10) % 10;
  let offset = (10 + props.digit - current) % 10;
  if (offset > 5) offset -= 10;
  return `translateY(${offset * 100}%)`;
});
</script>

<template>
  <motion.span
    data-slot="sliding-number-display"
    :style="{
      transform,
      position: 'absolute',
      inset: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }"
  >
    {{ digit }}
  </motion.span>
</template>

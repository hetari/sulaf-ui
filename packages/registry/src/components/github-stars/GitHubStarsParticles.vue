<script setup lang="ts">
import { AnimatePresence, motion, useReducedMotion } from "motion-v";
import { computed } from "vue";

import { useGitHubStarsContext } from "./useGitHubStars";

const props = withDefaults(
  defineProps<{
    size?: number;
    count?: number;
    radius?: number;
    spread?: number;
    duration?: number;
    holdDelay?: number;
    delay?: number;
  }>(),
  {
    size: 4,
    count: 6,
    radius: 30,
    spread: 360,
    duration: 0.8,
    holdDelay: 0.05,
    delay: 0,
  },
);

const { isComplete } = useGitHubStarsContext();
const reduce = useReducedMotion();

const show = computed(() => isComplete.value && !reduce.value);

const particles = computed(() => {
  const fullCircle = props.spread % 360 === 0 && props.spread !== 0;
  const angleStep =
    (props.spread * (Math.PI / 180)) /
    (fullCircle ? Math.max(1, props.count) : Math.max(1, props.count - 1));

  return Array.from({ length: props.count }, (_, index) => {
    const angle = index * angleStep;
    const x = Math.round(Math.cos(angle) * props.radius * 100) / 100;
    const y = Math.round(Math.sin(angle) * props.radius * 100) / 100;
    return { index, x, y };
  });
});
</script>

<template>
  <div data-slot="github-stars-particles" class="relative">
    <slot />
    <AnimatePresence>
      <motion.div
        v-for="particle in show ? particles : []"
        :key="particle.index"
        aria-hidden="true"
        class="pointer-events-none absolute top-1/2 left-1/2 rounded-full"
        :style="{
          backgroundColor: 'currentcolor',
          width: `${size}px`,
          height: `${size}px`,
        }"
        :initial="{ scale: 0, opacity: 0, x: 0, y: 0 }"
        :animate="{
          x: `${particle.x}px`,
          y: `${particle.y}px`,
          scale: [0, 1, 0],
          opacity: [0, 1, 0],
        }"
        :transition="{
          duration,
          delay: delay + particle.index * holdDelay,
          ease: 'easeOut',
        }"
      />
    </AnimatePresence>
  </div>
</template>

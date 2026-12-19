<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { motion } from "motion-v";
import { computed } from "vue";

import { EASE_OUT } from "./motion";
import type { GitHubStarsParticlesProps } from "./types";
import { toCssColor, useGitHubStarsContext } from "./useGitHubStars";

const props = withDefaults(defineProps<GitHubStarsParticlesProps>(), {
  particlesSize: 4,
  particlesCount: 6,
  particlesRadius: 30,
  particlesSpread: 360,
  particlesDuration: 0.8,
  particlesHoldDelay: 0.05,
  particlesDelay: 0,
});
defineSlots<{
  /** The element the dots burst around. */
  default?: () => unknown;
}>();

const { isComplete, animated, starColor } = useGitHubStarsContext();

const color = computed(() => toCssColor(props.particlesColor) ?? starColor.value ?? "currentcolor");

/** One spark per step of the arc. A full circle does not repeat its first spark. */
const particles = computed(() => {
  const { particlesCount: count, particlesSpread: spread, particlesRadius: radius } = props;
  const fullCircle = spread % 360 === 0 && spread !== 0;
  const step = (spread * (Math.PI / 180)) / Math.max(1, fullCircle ? count : count - 1);

  return Array.from({ length: count }, (_, index) => ({
    x: Math.round(Math.cos(index * step) * radius * 100) / 100,
    y: Math.round(Math.sin(index * step) * radius * 100) / 100,
    delay: props.particlesDelay + index * props.particlesHoldDelay,
  }));
});
</script>

<template>
  <div data-slot="github-stars-particles" :class="cn('relative', props.class)">
    <slot />
    <template v-if="isComplete && animated">
      <motion.div
        v-for="(particle, index) in particles"
        :key="index"
        aria-hidden="true"
        class="pointer-events-none absolute inset-s-1/2 top-1/2 rounded-full"
        :style="{
          backgroundColor: color,
          width: `${props.particlesSize}px`,
          height: `${props.particlesSize}px`,
          margin: `-${props.particlesSize / 2}px`,
        }"
        :initial="{ x: 0, y: 0, scale: 1, opacity: 0 }"
        :animate="{
          x: `${particle.x}px`,
          y: `${particle.y}px`,
          scale: [1, 1, 0],
          opacity: [0, 1, 1, 0],
        }"
        :transition="{
          duration: props.particlesDuration,
          delay: particle.delay,
          ease: EASE_OUT,
          // Stays hidden at the center until its delay ends.
          opacity: {
            duration: props.particlesDuration,
            delay: particle.delay,
            times: [0, 0.01, 0.6, 1],
          },
        }"
      />
    </template>
  </div>
</template>

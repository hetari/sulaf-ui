<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { motion, useReducedMotion } from "motion-v";
import { type HTMLAttributes, computed } from "vue";

import type { GitHubStarsParticlesProps } from "./types";
import { toCssColor, useGitHubStarsContext } from "./useGitHubStars";

const props = withDefaults(
  defineProps<GitHubStarsParticlesProps & { class?: HTMLAttributes["class"] }>(),
  {
    particlesSize: 4,
    particlesCount: 6,
    particlesRadius: 30,
    particlesSpread: 360,
    particlesDuration: 0.8,
    particlesHoldDelay: 0.05,
    particlesDelay: 0,
    particlesOrder: "random",
    particlesInherit: false,
  },
);

const { isComplete, star } = useGitHubStarsContext();
const reduce = useReducedMotion();

/** Burst when the star is full. Without a star, when the count ends. */
const show = computed(() => (star.value?.isFull ?? isComplete.value) && !reduce.value);

/** The `particles*` props, or the star's own values with `particlesInherit`. */
const burst = computed(() => {
  const source = props.particlesInherit ? star.value : undefined;
  if (!source) {
    return {
      color: toCssColor(props.particlesColor) ?? star.value?.color ?? "currentcolor",
      size: props.particlesSize,
      radius: props.particlesRadius,
      delay: props.particlesDelay,
      duration: props.particlesDuration,
    };
  }

  // The default 18px star has 4px sparks that fly 30px. Other sizes scale with it.
  return {
    color: source.color ?? "currentcolor",
    size: (source.size * 4) / 18,
    radius: (source.size * 30) / 18,
    delay: source.delay,
    duration: source.duration,
  };
});

const particles = computed(() => {
  const { particlesCount: count, particlesSpread: spread } = props;
  const fullCircle = spread % 360 === 0 && spread !== 0;
  const angleStep = (spread * (Math.PI / 180)) / Math.max(1, fullCircle ? count : count - 1);
  const { radius, delay } = burst.value;

  /** Each spark's place in the queue. */
  const turns = Array.from({ length: count }, (_, index) => index);
  if (props.particlesOrder === "last") turns.reverse();
  if (props.particlesOrder === "random") turns.sort(() => Math.random() - 0.5);

  return turns.map((turn, index) => ({
    x: Math.round(Math.cos(index * angleStep) * radius * 100) / 100,
    y: Math.round(Math.sin(index * angleStep) * radius * 100) / 100,
    delay: delay + turn * props.particlesHoldDelay,
  }));
});
</script>

<template>
  <div data-slot="github-stars-particles" :class="cn('relative', props.class)">
    <slot />
    <motion.div
      v-for="(particle, index) in show ? particles : []"
      :key="index"
      aria-hidden="true"
      class="pointer-events-none absolute start-1/2 top-1/2 rounded-full"
      :style="{
        backgroundColor: burst.color,
        width: `${burst.size}px`,
        height: `${burst.size}px`,
        margin: `-${burst.size / 2}px`,
      }"
      :initial="{ x: 0, y: 0, scale: 1, opacity: 0 }"
      :animate="{
        x: `${particle.x}px`,
        y: `${particle.y}px`,
        scale: [1, 1, 0],
        opacity: [0, 1, 1, 0],
      }"
      :transition="{
        duration: burst.duration,
        delay: particle.delay,
        ease: 'easeOut',
        // Stays hidden at the center until its delay ends.
        opacity: {
          duration: burst.duration,
          delay: particle.delay,
          times: [0, 0.01, 0.6, 1],
        },
      }"
    />
  </div>
</template>

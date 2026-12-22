<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useElementBounding, useResizeObserver } from "@vueuse/core";
import { motion, useReducedMotion } from "motion-v";
import { computed, useId, useTemplateRef } from "vue";

import { EASE_OUT } from "./motion";
import type { AnimatedBeamProps } from "./types";

const props = withDefaults(defineProps<AnimatedBeamProps>(), {
  from: undefined,
  to: undefined,
  curvature: 0,
  reverse: false,
  pathColor: "var(--muted-foreground)",
  pathWidth: 2,
  pathOpacity: 0.2,
  gradientStartColor: "#ffaa40",
  gradientStopColor: "#9c40ff",
  delay: 0,
  duration: 5,
  repeat: Number.POSITIVE_INFINITY,
  repeatDelay: 0,
  startXOffset: 0,
  startYOffset: 0,
  endXOffset: 0,
  endYOffset: 0,
  disableAnimation: false,
});

const id = useId();
const svg = useTemplateRef<SVGSVGElement>("svg");
const box = useElementBounding(svg);
const from = useElementBounding(() => props.from);
const to = useElementBounding(() => props.to);

// A new box size moves the elements in it, even when their own size stays the same.
useResizeObserver(svg, () => {
  from.update();
  to.update();
});

const path = computed(() => {
  // Not measured yet, such as on the server.
  if (!from.width.value || !to.width.value) return undefined;

  const startX = from.left.value - box.left.value + from.width.value / 2 + props.startXOffset;
  const startY = from.top.value - box.top.value + from.height.value / 2 + props.startYOffset;
  const endX = to.left.value - box.left.value + to.width.value / 2 + props.endXOffset;
  const endY = to.top.value - box.top.value + to.height.value / 2 + props.endYOffset;

  return `M ${startX},${startY} Q ${(startX + endX) / 2},${startY - props.curvature} ${endX},${endY}`;
});

const reducedMotion = useReducedMotion();
const still = computed(() => props.disableAnimation || reducedMotion.value);

// The light is a gradient that slides across the box, so the path itself never changes.
const gradient = computed(() => {
  if (still.value) {
    return { x1: props.reverse ? "100%" : "0%", x2: props.reverse ? "0%" : "100%" };
  }
  return props.reverse
    ? { x1: ["90%", "-10%"], x2: ["100%", "0%"] }
    : { x1: ["10%", "110%"], x2: ["0%", "100%"] };
});

const transition = computed(() =>
  still.value
    ? { duration: 0 }
    : {
        delay: props.delay,
        duration: props.duration,
        ease: EASE_OUT,
        repeat: props.repeat,
        repeatDelay: props.repeatDelay,
      },
);
</script>

<template>
  <svg
    ref="svg"
    aria-hidden="true"
    data-slot="animated-beam"
    fill="none"
    :class="cn('pointer-events-none absolute inset-0 size-full overflow-visible', props.class)"
  >
    <template v-if="path">
      <path
        data-slot="animated-beam-line"
        :d="path"
        :stroke="props.pathColor"
        :stroke-width="props.pathWidth"
        :stroke-opacity="props.pathOpacity"
        stroke-linecap="round"
      />
      <path
        data-slot="animated-beam-light"
        :d="path"
        :stroke="`url(#${id})`"
        :stroke-width="props.pathWidth"
        stroke-linecap="round"
      />
    </template>
    <defs>
      <!-- motion-v restarts only when `animate` changes, so a new timing needs a new gradient. -->
      <motion.linearGradient
        :id="id"
        :key="JSON.stringify(transition)"
        gradientUnits="userSpaceOnUse"
        y1="0%"
        y2="0%"
        :initial="{ x1: '0%', x2: '0%' }"
        :animate="gradient"
        :transition="transition"
      >
        <stop :stop-color="props.gradientStartColor" stop-opacity="0" />
        <stop :stop-color="props.gradientStartColor" />
        <stop offset="32.5%" :stop-color="props.gradientStopColor" />
        <stop offset="100%" :stop-color="props.gradientStopColor" stop-opacity="0" />
      </motion.linearGradient>
    </defs>
  </svg>
</template>

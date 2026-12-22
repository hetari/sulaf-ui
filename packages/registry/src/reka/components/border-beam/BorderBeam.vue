<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { usePreferredReducedMotion } from "@vueuse/core";
import { motion } from "motion-v";
import { computed } from "vue";

import type { BorderBeamProps } from "./types";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  size: 50,
  duration: 6,
  delay: 0,
  colorFrom: "#ffaa40",
  colorTo: "#9c40ff",
  transition: undefined,
  initialOffset: 0,
  borderWidth: 1,
  disableAnimation: false,
  style: undefined,
});

// CSS hides the light for reduced motion. This also stops the loop behind it.
const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !props.disableAnimation && reducedMotion.value !== "reduce");

const start = computed(() => `${props.initialOffset}%`);

// `offset-distance` is not a compositor property, but only it follows the shape of the border.
const animate = computed(() => {
  if (!animated.value) return { offsetDistance: start.value };
  return {
    offsetDistance: props.reverse
      ? [`${100 - props.initialOffset}%`, `${-props.initialOffset}%`]
      : [start.value, `${100 + props.initialOffset}%`],
  };
});

const transition = computed(() =>
  animated.value
    ? {
        repeat: Number.POSITIVE_INFINITY,
        ease: "linear" as const,
        duration: props.duration,
        delay: -props.delay,
        ...props.transition,
      }
    : { duration: 0 },
);
</script>

<template>
  <div
    aria-hidden="true"
    data-slot="border-beam"
    class="pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--border-beam-width) border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] mask-intersect [mask-clip:padding-box,border-box]"
    :style="{ '--border-beam-width': `${props.borderWidth}px` }"
  >
    <!-- motion-v restarts only when `animate` changes, so a new timing needs a new light. -->
    <motion.div
      :key="JSON.stringify(transition)"
      data-slot="border-beam-light"
      :class="
        cn(
          'absolute aspect-square bg-linear-to-l from-(--color-from) via-(--color-to) to-transparent motion-reduce:hidden',
          props.class,
        )
      "
      :style="{
        width: `${props.size}px`,
        offsetPath: `rect(0 auto auto 0 round ${props.size}px)`,
        '--color-from': props.colorFrom,
        '--color-to': props.colorTo,
        ...props.style,
      }"
      :initial="{ offsetDistance: start }"
      :animate="animate"
      :transition="transition"
    />
  </div>
</template>

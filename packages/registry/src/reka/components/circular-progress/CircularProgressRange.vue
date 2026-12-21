<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import { injectCircularProgressContext, useCircularProgressPercentage } from "./context";
import type { CircularProgressRangeProps } from "./types";

const props = defineProps<CircularProgressRangeProps>();
const { size, thickness, radius, disableAnimation } = injectCircularProgressContext();
const percentage = useCircularProgressPercentage();
</script>

<template>
  <!-- `pathLength` makes the dash units percent. Indeterminate shows a quarter arc.
       At 0 the round cap would leave a dot, so the arc drains first and then fades. -->
  <circle
    data-slot="circular-progress-range"
    :cx="size / 2"
    :cy="size / 2"
    :r="radius"
    :stroke-width="thickness"
    stroke-linecap="round"
    pathLength="100"
    stroke-dasharray="100"
    :stroke-dashoffset="100 - (percentage ?? 25)"
    :opacity="percentage === 0 ? 0 : undefined"
    :class="
      cn(
        'stroke-current',
        !disableAnimation && [
          'transition-[stroke-dashoffset,opacity] duration-[500ms,150ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          percentage === 0 && 'delay-[0ms,250ms]',
        ],
        props.class,
      )
    "
  />
</template>

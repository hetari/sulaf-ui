<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import { injectCircularProgressContext, useCircularProgressPercentage } from "./context";
import type { CircularProgressRangeProps } from "./types";

const props = defineProps<CircularProgressRangeProps>();
const { size, thickness } = injectCircularProgressContext();
const percentage = useCircularProgressPercentage();
</script>

<template>
  <!-- `pathLength` makes the dash units percent. Indeterminate shows a quarter arc. -->
  <circle
    data-slot="circular-progress-range"
    :cx="size / 2"
    :cy="size / 2"
    :r="Math.max(0, (size - thickness) / 2)"
    :stroke-width="thickness"
    stroke-linecap="round"
    pathLength="100"
    stroke-dasharray="100"
    :stroke-dashoffset="100 - (percentage ?? 25)"
    :opacity="percentage === 0 ? 0 : undefined"
    :class="
      cn(
        'stroke-primary transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none',
        props.class,
      )
    "
  />
</template>

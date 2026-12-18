<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import { injectMediaPlayerContext } from "./context";

// Two icons in one place. Both stay mounted, so a fast second press turns the swap around.
defineProps<{ active: boolean }>();
const player = injectMediaPlayerContext();

const iconClass = (shown: boolean) =>
  cn(
    "inline-flex [grid-area:1/1]",
    !shown && "opacity-0",
    !player.disableAnimation.value && [
      "ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[opacity,scale,filter] motion-reduce:transition-opacity",
      shown ? "duration-200" : "duration-140 motion-safe:scale-90 motion-safe:blur-[3px]",
    ],
  );
</script>

<template>
  <span class="inline-grid" aria-hidden="true">
    <span :class="iconClass(!active)"><slot /></span>
    <span :class="iconClass(active)"><slot name="active" /></span>
  </span>
</template>

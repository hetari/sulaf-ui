<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { ShineBorderProps } from "./types";

const props = withDefaults(defineProps<ShineBorderProps>(), {
  borderWidth: 1,
  duration: 14,
  shineColor: "var(--foreground)",
  disableAnimation: false,
});
</script>

<template>
  <div
    aria-hidden="true"
    data-slot="shine-border"
    :data-animate="props.disableAnimation ? undefined : true"
    :class="cn('pointer-events-none absolute inset-0 rounded-[inherit]', props.class)"
    :style="{
      '--shine-border-duration': `${props.duration}s`,
      backgroundImage: `radial-gradient(transparent, transparent, ${[props.shineColor].flat().join(', ') || 'transparent'}, transparent, transparent)`,
      padding: `${props.borderWidth}px`,
    }"
  />
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useElementSize } from "@vueuse/core";
import { computed, useTemplateRef } from "vue";

import { barsPath } from "./bars";
import type { AudioWaveformBarsProps } from "./types";

const props = withDefaults(defineProps<AudioWaveformBarsProps>(), { progress: 0 });

const root = useTemplateRef<HTMLElement>("root");
const { width } = useElementSize(root);
// A bar is 2px wide with a 1px gap.
const count = computed(() => Math.max(1, Math.floor(width.value / 3)));
const path = computed(() => barsPath(props.peaks, count.value));
const clip = computed(
  () => `inset(0 ${(1 - Math.min(Math.max(props.progress, 0), 1)) * 100}% 0 0)`,
);
</script>

<template>
  <span
    ref="root"
    aria-hidden="true"
    data-slot="audio-waveform-bars"
    :class="cn('pointer-events-none relative block h-full w-full', props.class)"
  >
    <svg
      v-for="played in [false, true]"
      :key="String(played)"
      :viewBox="`0 0 ${count} 100`"
      preserveAspectRatio="none"
      :class="
        cn('absolute inset-0 size-full', played ? 'fill-primary' : 'fill-muted-foreground/40')
      "
      :style="played ? { clipPath: clip } : undefined"
    >
      <path :d="path" />
    </svg>
  </span>
</template>

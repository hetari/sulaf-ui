<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useMounted, usePreferredReducedMotion } from "@vueuse/core";
import { computed, useTemplateRef, watchPostEffect } from "vue";

import type { IphoneProps } from "./types";

const props = defineProps<IphoneProps>();
defineSlots<{
  /**
   * Your own screen in markup. Wins over `videoSrc` and `src`. The screen is a size container,
   * so `cqw` units scale with the phone. The island covers the top `12cqw`.
   */
  default?: () => unknown;
}>();

const motion = usePreferredReducedMotion();
// The server does not know the motion setting, so it counts only once the client has mounted.
const mounted = useMounted();
const still = computed(
  () => props.disableAnimation || (mounted.value && motion.value === "reduce"),
);

const video = useTemplateRef("video");

// No `autoplay` attribute: server HTML would play before the motion setting is known.
watchPostEffect(() => {
  if (!mounted.value) return;
  if (still.value) video.value?.pause();
  // A browser can refuse to play, such as in a power saving mode.
  else video.value?.play()?.catch(() => {});
});
</script>

<template>
  <div data-slot="iphone" :class="cn('relative aspect-[400/818] w-full', props.class)">
    <svg aria-hidden="true" viewBox="0 0 400 818" class="absolute inset-0 size-full">
      <!-- Buttons go first, so the body covers their inner half. -->
      <g class="fill-muted-foreground/50">
        <rect x="0" y="150" width="8" height="34" rx="2" />
        <rect x="0" y="214" width="8" height="62" rx="2" />
        <rect x="0" y="290" width="8" height="62" rx="2" />
        <rect x="392" y="238" width="8" height="96" rx="2" />
      </g>
      <rect
        x="5"
        y="1"
        width="390"
        height="816"
        rx="63"
        stroke-width="2"
        class="fill-muted stroke-muted-foreground/40"
      />
      <rect
        x="10"
        y="6"
        width="380"
        height="806"
        rx="58"
        class="fill-foreground dark:fill-background"
      />
    </svg>

    <div
      data-slot="iphone-screen"
      class="@container absolute inset-x-[4.5%] inset-y-[1.71%] isolate overflow-hidden rounded-[13.74%/6.33%] bg-background"
    >
      <slot>
        <video
          v-if="videoSrc"
          ref="video"
          :key="videoSrc"
          :src="videoSrc"
          :aria-label="alt || undefined"
          :controls="still"
          muted
          loop
          playsinline
          class="size-full object-cover"
        />
        <img v-else-if="src" :src="src" :alt="alt ?? ''" class="size-full object-cover" />
      </slot>
    </div>

    <svg
      aria-hidden="true"
      viewBox="0 0 400 818"
      class="pointer-events-none absolute inset-0 size-full"
    >
      <!-- In dark mode the screen can be as black as the island, so the island gets an edge. -->
      <g data-slot="iphone-island">
        <rect
          x="144"
          y="25"
          width="112"
          height="32"
          rx="16"
          stroke-width="2"
          class="fill-foreground dark:fill-background dark:stroke-muted"
        />
        <circle cx="236" cy="41" r="5" class="fill-muted-foreground/40" />
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useMounted, usePreferredReducedMotion } from "@vueuse/core";
import { computed, useTemplateRef, watchPostEffect } from "vue";

import type { AndroidProps } from "./types";

const props = defineProps<AndroidProps>();
defineSlots<{
  /**
   * Your own screen in markup. Wins over `videoSrc` and `src`. The screen is a size container,
   * so `cqw` units scale with the phone. The camera covers the middle of the top `10cqw`.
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

// No `autoplay` attribute: server HTML would play before the motion preference is known.
watchPostEffect(() => {
  if (!video.value || !mounted.value) return;
  if (still.value) video.value.pause();
  // A browser can refuse to play, such as in a power saving mode.
  else video.value.play()?.catch(() => {});
});
</script>

<template>
  <div data-slot="android" :class="cn('relative aspect-[400/840] w-full', props.class)">
    <svg aria-hidden="true" viewBox="0 0 400 840" class="absolute inset-0 size-full">
      <!-- Keys go first, so the body covers their inner half. -->
      <g class="fill-muted-foreground/50">
        <rect x="392" y="180" width="8" height="96" rx="2" />
        <rect x="392" y="306" width="8" height="56" rx="2" />
      </g>
      <rect
        x="5"
        y="1"
        width="390"
        height="838"
        rx="50"
        stroke-width="2"
        class="fill-muted stroke-muted-foreground/40"
      />
      <rect
        x="10"
        y="6"
        width="380"
        height="828"
        rx="45"
        class="fill-foreground dark:fill-background"
      />
    </svg>

    <div
      data-slot="android-screen"
      class="@container absolute inset-x-[4.5%] inset-y-[1.667%] isolate overflow-hidden rounded-[10.16%/4.56%] bg-background"
    >
      <slot>
        <video
          v-if="videoSrc"
          :key="videoSrc"
          ref="video"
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
      viewBox="0 0 400 840"
      class="pointer-events-none absolute inset-0 size-full"
    >
      <g data-slot="android-camera">
        <circle
          cx="200"
          cy="36"
          r="11"
          stroke-width="2"
          class="fill-foreground stroke-muted-foreground/40 dark:fill-background"
        />
        <circle cx="200" cy="36" r="4" class="fill-muted-foreground/40" />
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { ChevronLeft, ChevronRight, LockIcon, Plus, ShareIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { useMounted, usePreferredReducedMotion } from "@vueuse/core";
import { computed, useTemplateRef, watchPostEffect } from "vue";

import type { BrowserProps } from "./types";

const props = withDefaults(defineProps<BrowserProps>(), { mode: "default", ratio: 1.6 });
defineSlots<{
  /** A live page for the screen, in your own markup. It wins over `videoSrc` and `src`. */
  default?: () => unknown;
}>();

const reducedMotion = usePreferredReducedMotion();
// Hydration does not patch attributes, so `controls` waits for the mount to match the server HTML.
const mounted = useMounted();
const still = computed(() => props.disableAnimation || reducedMotion.value === "reduce");

const video = useTemplateRef<HTMLVideoElement>("video");

// No `autoplay` attribute: server HTML would play before the motion preference is known.
// Post flush never runs on the server. The key on the video reruns this for a new `videoSrc`.
watchPostEffect(() => {
  if (still.value) video.value?.pause();
  // A browser may refuse to play, for example to save power.
  else video.value?.play()?.catch(() => {});
});
</script>

<template>
  <div data-slot="browser" :data-mode="mode" :class="cn('@container w-full', props.class)">
    <!-- Sizes in the toolbar are in `em`, so it grows and shrinks with the window. -->
    <div
      class="overflow-hidden rounded-[clamp(0.5rem,1.6cqw,0.875rem)] border bg-card text-card-foreground"
    >
      <div
        class="grid grid-cols-[1fr_minmax(0,2fr)_1fr] items-center gap-[1em] border-b px-[1.1em] py-[0.7em] text-[length:clamp(0.5rem,1.8cqw,0.875rem)] text-muted-foreground"
      >
        <div class="flex items-center gap-[1.4em]">
          <div aria-hidden="true" class="flex gap-[0.55em]">
            <span
              v-for="button in 3"
              :key="button"
              class="size-[0.85em] rounded-full bg-foreground/20"
            />
          </div>
          <div v-if="mode === 'default'" aria-hidden="true" class="flex items-center gap-[0.8em]">
            <ChevronLeft class="size-[1.15em] rtl:rotate-180" />
            <ChevronRight class="size-[1.15em] opacity-50 rtl:rotate-180" />
          </div>
        </div>

        <div
          class="flex h-[2.1em] min-w-0 items-center justify-center gap-[0.4em] rounded-[0.6em] bg-muted px-[0.7em]"
        >
          <template v-if="url">
            <LockIcon aria-hidden="true" class="size-[0.85em] shrink-0" />
            <span dir="ltr" class="truncate text-foreground" :title="url">{{ url }}</span>
          </template>
        </div>

        <div
          v-if="mode === 'default'"
          aria-hidden="true"
          class="flex items-center justify-end gap-[0.8em]"
        >
          <ShareIcon class="size-[1.15em]" />
          <Plus class="size-[1.15em]" />
        </div>
      </div>

      <div data-slot="browser-screen" class="relative bg-muted" :style="{ aspectRatio: ratio }">
        <div class="absolute inset-0 overflow-hidden">
          <slot v-if="$slots.default" />
          <video
            v-else-if="videoSrc"
            ref="video"
            :key="videoSrc"
            :src="videoSrc"
            :aria-label="alt"
            :controls="mounted && still"
            muted
            loop
            playsinline
            class="size-full object-cover object-top"
          />
          <img
            v-else-if="src"
            :src="src"
            :alt="alt ?? ''"
            class="size-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  </div>
</template>

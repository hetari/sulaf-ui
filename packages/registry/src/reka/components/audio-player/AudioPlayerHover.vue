<script setup lang="ts">
import { useElementSize } from "@vueuse/core";
import { computed, useTemplateRef } from "vue";

import { injectAudioPlayerContext } from "./context";
import { formatAudioTime } from "./format";
import type { AudioPlayerHoverProps } from "./types";

const props = defineProps<AudioPlayerHoverProps>();
const player = injectAudioPlayerContext();

const time = computed(() => (props.fraction ?? 0) * player.duration.value);
const title = computed(
  () => player.markers.value.filter((item) => item.start <= time.value).pop()?.title,
);

const label = useTemplateRef<HTMLElement>("label");
const { width } = useElementSize(label, undefined, { box: "border-box" });
// Centered on the pointer, and held inside the bar.
const left = computed(() => {
  const half = width.value / 2;
  return `clamp(0px, calc(${(props.fraction ?? 0) * 100}% - ${half}px), calc(100% - ${width.value}px))`;
});
</script>

<template>
  <Transition
    :css="!player.disableAnimation.value"
    enter-active-class="motion-safe:transition-[opacity,translate,scale] motion-safe:duration-160 ease-[cubic-bezier(0.16,1,0.3,1)]"
    enter-from-class="opacity-0 translate-y-1.5 scale-96"
    leave-active-class="motion-safe:transition-opacity motion-safe:duration-120 ease-[cubic-bezier(0.16,1,0.3,1)]"
    leave-to-class="opacity-0"
  >
    <span
      v-if="fraction !== null && player.duration.value"
      ref="label"
      aria-hidden="true"
      data-slot="audio-player-hover"
      class="bg-popover text-popover-foreground ring-foreground/10 pointer-events-none absolute bottom-full z-10 mb-2 flex w-max max-w-44 flex-col items-center rounded-md px-2 py-1 text-xs shadow-md ring-1"
      :style="{ left }"
    >
      <span v-if="title" class="max-w-full truncate font-semibold">{{ title }}</span>
      <span class="text-muted-foreground tabular-nums">{{ formatAudioTime(time) }}</span>
    </span>
  </Transition>
</template>

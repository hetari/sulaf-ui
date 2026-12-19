<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useMouseInElement, useThrottleFn } from "@vueuse/core";
import { SliderRange, SliderRoot, SliderThumb, SliderTrack, useDirection } from "reka-ui";
import { computed, ref, useTemplateRef } from "vue";
import type { ComponentPublicInstance } from "vue";

import { injectMediaPlayerContext } from "./context";
import { formatTime } from "./format";
import type { MediaPlayerSeekProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerSeekProps>(), { label: "Seek" });
const player = injectMediaPlayerContext();
const direction = useDirection();

const root = useTemplateRef<ComponentPublicInstance>("root");
const { elementX, elementWidth, isOutside } = useMouseInElement(root);

// While dragging, the thumb follows the pointer and the video follows a little later.
const dragging = ref<number | null>(null);
const value = computed(() => dragging.value ?? player.currentTime.value);
const duration = player.duration;

const bufferedPercent = computed(() => {
  if (!duration.value) return 0;
  const time = player.currentTime.value;
  const range = player.buffered.value.find(([start, end]) => time >= start && time <= end);
  return Math.min(((range?.[1] ?? 0) / duration.value) * 100, 100);
});

const hoverTime = computed(() => {
  if (!elementWidth.value) return 0;
  const ratio = Math.min(Math.max(elementX.value / elementWidth.value, 0), 1);
  return (direction.value === "rtl" ? 1 - ratio : ratio) * duration.value;
});

const seekWhileDragging = useThrottleFn(
  (time: number) => player.run((store) => store.seek(time)),
  150,
);

// Counts the changes, so an old seek does not end a newer drag.
let revision = 0;

function onUpdate(values: number[] | undefined) {
  const time = values?.[0];
  if (time === undefined) return;
  revision++;
  dragging.value = time;
  seekWhileDragging(time);
}

async function onCommit(values: number[]) {
  const store = player.store.value;
  const committed = revision;
  try {
    await store?.seek(values[0]!);
  } catch {
    // The seek was cancelled by a newer one.
  }
  if (committed === revision) dragging.value = null;
}
</script>

<template>
  <SliderRoot
    ref="root"
    :model-value="[value]"
    :max="duration || 1"
    :step="1"
    :dir="direction"
    :disabled="disabled || !duration"
    data-slot="media-player-seek"
    :class="
      cn(
        'group/seek relative flex h-5 w-full touch-none items-center select-none data-[disabled]:opacity-50',
        props.class,
      )
    "
    @update:model-value="onUpdate"
    @value-commit="onCommit"
  >
    <SliderTrack
      class="bg-foreground/20 relative h-1 grow overflow-hidden rounded-full group-hover/seek:h-1.5 motion-safe:transition-[height] motion-safe:ease-out"
    >
      <div
        class="bg-foreground/25 absolute inset-y-0 inset-s-0"
        :style="{ width: `${bufferedPercent}%` }"
        aria-hidden="true"
      />
      <SliderRange class="bg-primary absolute h-full" />
    </SliderTrack>
    <SliderThumb
      :aria-label="label"
      :aria-valuetext="`${formatTime(value)} of ${formatTime(duration)}`"
      class="bg-primary ring-ring/50 block size-3 rounded-full shadow-sm outline-none hover:ring-3 focus-visible:ring-3 motion-safe:transition-[box-shadow]"
    />
    <span
      v-if="!isOutside && duration && dragging === null"
      aria-hidden="true"
      class="bg-foreground text-background pointer-events-none absolute bottom-full mb-2 -translate-x-1/2 rounded-md px-2 py-1 text-xs tabular-nums"
      :style="{ left: `${elementX}px` }"
    >
      {{ formatTime(hoverTime) }}
    </span>
  </SliderRoot>
</template>

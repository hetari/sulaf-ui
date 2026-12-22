<script setup lang="ts">
import { ZoomInIcon, ZoomOutIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { Skeleton } from "@sulaf/ui/components/ui/skeleton";
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnMounted, useElementSize, useEventListener } from "@vueuse/core";
import { SliderRoot, SliderThumb, SliderTrack } from "reka-ui";
import { computed, useTemplateRef } from "vue";

import { injectAudioPlayerContext, seekValueText, useScrubPause } from "../audio-player";
import { AudioWaveformBars, peakBetween } from "../audio-waveform";
import type { AudioWaveformScrollerEmits, AudioWaveformScrollerProps } from "./types";

const props = withDefaults(defineProps<AudioWaveformScrollerProps>(), {
  defaultZoom: 8,
  zoomLevels: () => [4, 8, 16, 32],
  label: "Position in the track",
});
defineEmits<AudioWaveformScrollerEmits>();
const player = injectAudioPlayerContext();
tryOnMounted(player.loadPeaks);

const zoom = defineModel<number | undefined>("zoom", { default: undefined });
const seconds = computed(() => zoom.value ?? props.defaultZoom);
const levels = computed(() => [...props.zoomLevels].sort((a, b) => a - b));
const closer = computed(() => levels.value.filter((level) => level < seconds.value).pop());
const wider = computed(() => levels.value.find((level) => level > seconds.value));

const failed = computed(() => player.status.value === "error" || player.peaksFailed.value);
const loading = computed(() => !player.peaks.value && !failed.value);
const skeletonClass = computed(() =>
  cn(
    "absolute inset-0 motion-reduce:animate-none",
    player.disableAnimation.value && "animate-none",
  ),
);

const view = useTemplateRef<HTMLElement>("view");
const { width } = useElementSize(view);
const count = computed(() => Math.max(1, Math.floor(width.value / 3)));
/** Seconds that one bar covers. */
const step = computed(() => seconds.value / count.value);
/** The first bar in view. The path is drawn again only when this changes. */
const first = computed(() =>
  Math.floor((player.currentTime.value - seconds.value / 2) / step.value),
);
const offset = computed(
  () => (player.currentTime.value - seconds.value / 2) / step.value - first.value,
);

const path = computed(() => {
  const peaks = player.peaks.value;
  if (!peaks || !player.duration.value) return "";
  const perSecond = peaks.length / player.duration.value;
  let d = "";
  for (let i = 0; i <= count.value; i++) {
    const time = (first.value + i) * step.value;
    if (time < 0 || time >= player.duration.value) continue;
    const height = Math.max(
      3,
      peakBetween(peaks, time * perSecond, (time + step.value) * perSecond) * 100,
    );
    d += `M${i} ${50 - height / 2}h.66v${height}h-.66z`;
  }
  return d;
});

/** A flat line for the part of the view before the start and after the end. */
const silence = computed(() => {
  if (!player.peaks.value || !player.duration.value) return "";
  let d = "";
  for (let i = 0; i <= count.value; i++) {
    const time = (first.value + i) * step.value;
    if (time < 0 || time >= player.duration.value) d += `M${i} 48.5h.66v3h-.66z`;
  }
  return d;
});

const progress = computed(() =>
  player.duration.value ? player.currentTime.value / player.duration.value : 0,
);
const inView = computed(() => {
  const total = player.duration.value || 1;
  const size = Math.min(seconds.value / total, 1);
  const middle = player.currentTime.value / total;
  // Cut at both ends of the track, so the box keeps its border.
  const left = Math.max(0, middle - size / 2);
  const right = Math.min(1, middle + size / 2);
  return { left: `${left * 100}%`, width: `${(right - left) * 100}%` };
});

// Drag the zoomed waveform, as you would drag a tape past the playhead.
let grabbed: { x: number; time: number } | null = null;
const scrub = useScrubPause(player);
/** Where the pointer went down on the overview. */
let pressed: number | null = null;
useEventListener(["pointerup", "pointercancel"], () => {
  grabbed = null;
  pressed = null;
  scrub.end();
});
function onPointerDown(event: PointerEvent) {
  if (event.button !== 0 || !width.value) return;
  grabbed = { x: event.clientX, time: player.currentTime.value };
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
}
function onPointerMove(event: PointerEvent) {
  if (!grabbed || Math.abs(event.clientX - grabbed.x) <= 3) return;
  scrub.start();
  player.seek(grabbed.time - ((event.clientX - grabbed.x) / width.value) * seconds.value);
}
// A drag on the overview holds the audio too.
function onOverviewMove(event: PointerEvent) {
  if (pressed !== null && Math.abs(event.clientX - pressed) > 3) scrub.start();
}
</script>

<template>
  <div data-slot="audio-waveform-scroller" :class="cn('flex w-full flex-col gap-2', props.class)">
    <div
      dir="ltr"
      class="relative h-8 overflow-hidden pointer-coarse:h-11"
      data-slot="audio-waveform-overview"
    >
      <Skeleton v-if="loading" :class="skeletonClass" />
      <template v-else-if="player.peaks.value">
        <AudioWaveformBars :peaks="player.peaks.value" :progress="progress" />
        <span
          aria-hidden="true"
          class="bg-primary/10 ring-primary pointer-events-none absolute inset-y-px rounded-sm ring-1"
          :style="inView"
        />
        <SliderRoot
          :model-value="[player.currentTime.value]"
          :max="player.duration.value || 1"
          :step="1"
          class="absolute inset-0 flex cursor-pointer touch-none items-center select-none"
          @update:model-value="(values) => player.seek(values![0]!)"
          @pointerdown.capture="
            (event: PointerEvent) => event.button === 0 && (pressed = event.clientX)
          "
          @pointermove="onOverviewMove"
        >
          <SliderTrack class="h-full grow" />
          <SliderThumb
            :aria-label="label"
            :aria-valuenow="Math.floor(player.currentTime.value)"
            :aria-valuetext="
              seekValueText(player.currentTime.value, player.duration.value, player.markers.value)
            "
            class="ring-ring/50 block h-8 w-0.5 rounded-full outline-none focus-visible:ring-3"
          />
        </SliderRoot>
      </template>
    </div>

    <!-- A pointer shortcut. The overview above does the same from the keyboard. -->
    <div
      ref="view"
      dir="ltr"
      aria-hidden="true"
      data-slot="audio-waveform-zoomed"
      class="relative h-24 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
    >
      <Skeleton v-if="loading" :class="skeletonClass" />
      <svg
        v-else-if="player.peaks.value"
        :viewBox="`0 0 ${count} 100`"
        preserveAspectRatio="none"
        class="fill-muted-foreground/60 size-full"
      >
        <g :transform="`translate(${-offset} 0)`">
          <path :d="path" />
          <path :d="silence" class="opacity-50" />
        </g>
      </svg>
      <span class="bg-primary absolute inset-y-0 start-1/2 w-0.5 -translate-x-1/2" />
    </div>

    <div class="flex items-center justify-end gap-1">
      <span class="text-muted-foreground me-1 text-sm tabular-nums">{{ seconds }} s in view</span>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Zoom out"
        class="pointer-coarse:size-11 aria-disabled:opacity-50"
        :aria-disabled="!wider || failed || undefined"
        @click="wider && !failed && (zoom = wider)"
      >
        <ZoomOutIcon />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Zoom in"
        class="pointer-coarse:size-11 aria-disabled:opacity-50"
        :aria-disabled="!closer || failed || undefined"
        @click="closer && !failed && (zoom = closer)"
      >
        <ZoomInIcon />
      </Button>
    </div>
  </div>
</template>

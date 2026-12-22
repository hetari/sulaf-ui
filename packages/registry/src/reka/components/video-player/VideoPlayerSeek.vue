<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useElementSize, useEventListener } from "@vueuse/core";
import { SliderRoot, SliderThumb, SliderTrack, useDirection, useForwardProps } from "reka-ui";
import { computed, ref, shallowRef, toRef, useTemplateRef } from "vue";

import { chapterAt } from "./chapters";
import { injectVideoPlayerContext } from "./context";
import { formatTime, spokenTime } from "./format";
import type { VideoPlayerSeekProps, VideoPlayerSliderEmits } from "./types";
import { useVideoClock } from "./useVideoClock";

const props = withDefaults(defineProps<VideoPlayerSeekProps>(), { label: "Seek", step: 1 });
const emit = defineEmits<VideoPlayerSliderEmits>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "label", "disabled", "dir"));
const player = injectVideoPlayerContext();
const direction = useDirection(toRef(props, "dir"));
const rtl = computed(() => direction.value === "rtl");
const duration = player.duration;
const chapters = player.chapters;

// While dragging, the thumb follows the pointer and the video follows a little later.
const dragging = ref<number | null>(null);
const value = computed(() => dragging.value ?? player.currentTime.value);
const drawn = useVideoClock(player, () => dragging.value);

const root = useTemplateRef<HTMLElement>("root");
const { width } = useElementSize(root);
const preview = useTemplateRef<HTMLElement>("preview");
const previewSize = useElementSize(preview, undefined, { box: "border-box" });

// The pointer on the bar, and how far the preview may go without leaving the player.
const pointer = shallowRef<{ x: number; min: number; max: number } | null>(null);
function onPointerMove(event: PointerEvent) {
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const frame = player.container.value?.getBoundingClientRect() ?? box;
  pointer.value = {
    x: event.clientX - box.left,
    min: frame.left + 8 - box.left,
    max: frame.right - 8 - box.left,
  };
}
const hoverTime = computed(() => {
  if (!pointer.value || !width.value) return null;
  const ratio = Math.min(Math.max(pointer.value.x / width.value, 0), 1);
  return (rtl.value ? 1 - ratio : ratio) * duration.value;
});
const previewLeft = computed(() => {
  if (!pointer.value) return 0;
  const { x, min, max } = pointer.value;
  return Math.max(Math.min(x - previewSize.width.value / 2, max - previewSize.width.value), min);
});
const hoverChapter = computed(() =>
  hoverTime.value === null ? -1 : chapterAt(chapters.value, hoverTime.value),
);

// The storyboard tile for the time under the pointer, from `<track label="thumbnails">`.
const thumbnail = computed(() => {
  const track = player.thumbnails.value;
  const time = hoverTime.value;
  if (!track || time === null) return null;
  const cue = Array.from(track.cues).find((item) => time >= item.startTime && time < item.endTime);
  const [file, tile] = cue?.text.split("#xywh=") ?? [];
  if (!file || !tile) return null;
  const [x, y, w, h] = tile.split(",").map(Number);
  const url = new URL(file, track.src ?? document.baseURI).href;
  const scale = 176 / Number(w);
  return {
    box: { height: `${Number(h) * scale}px` },
    tile: {
      width: `${w}px`,
      height: `${h}px`,
      backgroundImage: `url("${url}")`,
      backgroundPosition: `-${x}px -${y}px`,
      scale: String(scale),
    },
  };
});

const clamp = (share: number) => Math.min(Math.max(share, 0), 1);
const bufferedEnd = (start: number, end: number) => {
  const from = Math.max(start, drawn.value);
  const range = player.buffered.value.find(([low, high]) => high > start && low <= from);
  return Math.min(range?.[1] ?? 0, end);
};
// One segment for each chapter, placed by time, so the gaps never move the seek position.
const segments = computed(() => {
  const total = duration.value || 1;
  const list = chapters.value.length
    ? chapters.value
    : [{ startTime: 0, endTime: total, text: "" }];
  return list.map(({ startTime, endTime }, index) => {
    const length = Math.max(endTime - startTime, 0.001);
    const share = (time: number) => clamp((time - startTime) / length);
    const gap = index === list.length - 1 ? 0 : 3;
    return {
      style: {
        insetInlineStart: `${(startTime / total) * 100}%`,
        width: `calc(${(length / total) * 100}% - ${gap}px)`,
      },
      buffered: share(bufferedEnd(startTime, endTime)),
      hover: hoverTime.value === null ? 0 : share(hoverTime.value),
      played: share(drawn.value),
      hovered: chapters.value.length > 0 && hoverChapter.value === index,
    };
  });
});

const knob = computed(() => {
  const x = clamp(drawn.value / (duration.value || 1)) * width.value;
  return { transform: `translateX(${rtl.value ? -x : x}px)` };
});

const valueText = computed(() => {
  const chapter = chapters.value[chapterAt(chapters.value, value.value)]?.text;
  const text = `${spokenTime(value.value)} of ${spokenTime(duration.value)}`;
  return chapter ? `${text}, ${chapter}` : text;
});

let seekedAt = 0;
function seekWhileDragging(time: number) {
  if (Date.now() - seekedAt < 150) return;
  seekedAt = Date.now();
  player.run((store) => store.seek(time));
}

// Counts the changes, so an old seek does not end a newer drag.
let revision = 0;

function onUpdate(values: number[] | undefined) {
  const time = values?.[0];
  if (time === undefined) return;
  revision++;
  dragging.value = time;
  seekWhileDragging(time);
  emit("update:modelValue", values);
}

async function onCommit(values: number[]) {
  emit("valueCommit", values);
  const store = player.store.value;
  const committed = revision;
  try {
    await store?.seek(values[0]!);
  } catch {
    // The seek was cancelled by a newer one.
  }
  if (committed === revision) dragging.value = null;
}

// A drag over 3 px pauses, so the frame under the pointer holds still. A click keeps playing.
let press: { x: number; resume: boolean; moved: boolean } | null = null;
function onPointerDown(event: PointerEvent) {
  press = { x: event.clientX, resume: false, moved: false };
  onPointerMove(event);
}
useEventListener("pointermove", (event: PointerEvent) => {
  if (!press || press.moved || Math.abs(event.clientX - press.x) <= 3) return;
  press.moved = true;
  press.resume = !player.paused.value;
  if (press.resume) player.run((store) => store.pause());
});
useEventListener(["pointerup", "pointercancel"], (event: PointerEvent) => {
  if (press?.resume) player.run((store) => store.play());
  press = null;
  if (event.pointerType === "touch") pointer.value = null;
});
</script>

<template>
  <!-- A live stream has no end, so it has no timeline. -->
  <div
    v-if="duration !== Number.POSITIVE_INFINITY"
    ref="root"
    data-slot="video-player-seek"
    :dir="direction"
    :class="cn('group/seek relative flex h-5 w-full items-center pointer-coarse:h-11', props.class)"
    @pointermove="onPointerMove"
    @pointerdown="onPointerDown"
    @pointerleave="pointer = null"
  >
    <SliderRoot
      v-bind="forwarded"
      :model-value="[value]"
      :max="duration || 1"
      :dir="direction"
      :disabled="disabled || !duration"
      class="absolute inset-0 flex touch-none items-center select-none data-[disabled]:opacity-50"
      @update:model-value="onUpdate"
      @value-commit="onCommit"
    >
      <SliderTrack class="relative h-full grow" aria-hidden="true">
        <span
          v-for="(segment, index) in segments"
          :key="index"
          :class="
            cn(
              'bg-foreground/20 absolute top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full group-hover/seek:h-1.5',
              segment.hovered && 'group-hover/seek:h-2',
              // Height, not scale: a scale would distort the rounded ends of this thin bar.
              !player.disableAnimation.value &&
                'motion-safe:transition-[height] motion-safe:duration-160 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
            )
          "
          :style="segment.style"
        >
          <span
            v-for="layer in [
              { share: segment.buffered, class: 'bg-foreground/25' },
              { share: segment.hover, class: 'bg-foreground/35' },
              { share: segment.played, class: 'bg-primary' },
            ]"
            :key="layer.class"
            :class="['absolute inset-0 origin-left rtl:origin-right', layer.class]"
            :style="{ transform: `scaleX(${layer.share})` }"
          />
        </span>
      </SliderTrack>
      <!-- The thumb Reka moves stays unseen. The knob below is drawn every frame. -->
      <SliderThumb
        :aria-label="label"
        :aria-valuetext="valueText"
        class="peer block size-3 opacity-0 outline-none"
      />
    </SliderRoot>
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-s-0 top-1/2 -ms-1.75 -mt-1.75"
      :style="knob"
    >
      <span
        :class="
          cn(
            'bg-primary ring-ring/50 block size-3.5 scale-0 rounded-full shadow-sm group-hover/seek:scale-100 group-has-[[role=slider]:focus-visible]/seek:scale-100 group-has-[[role=slider]:focus-visible]/seek:ring-3 pointer-coarse:scale-100',
            dragging !== null && 'scale-115!',
            !player.disableAnimation.value &&
              'motion-safe:transition-[scale] motion-safe:duration-160',
          )
        "
      />
    </span>
    <Transition
      :css="!player.disableAnimation.value"
      enter-active-class="transition-[opacity,translate,scale] duration-160 ease-[cubic-bezier(0.16,1,0.3,1)]"
      enter-from-class="opacity-0 motion-safe:translate-y-1.5 motion-safe:scale-96"
      leave-active-class="transition-opacity duration-120 ease-[cubic-bezier(0.16,1,0.3,1)]"
      leave-to-class="opacity-0"
    >
      <div
        v-if="hoverTime !== null && duration"
        ref="preview"
        aria-hidden="true"
        class="pointer-events-none absolute bottom-full z-10 mb-2 flex w-max flex-col items-center gap-1"
        :style="{ left: `${previewLeft}px` }"
      >
        <div
          v-if="thumbnail"
          class="bg-muted ring-foreground/20 w-44 overflow-hidden rounded-lg shadow-md ring-1"
          :style="thumbnail.box"
        >
          <div class="origin-top-left" :style="thumbnail.tile" />
        </div>
        <div
          class="bg-background/75 text-foreground ring-foreground/10 flex max-w-44 flex-col items-center rounded-md px-2 py-1 text-xs ring-1 backdrop-blur-md"
        >
          <span v-if="chapters[hoverChapter]" class="max-w-full truncate font-semibold">
            {{ chapters[hoverChapter]?.text }}
          </span>
          <span class="text-muted-foreground tabular-nums">{{ formatTime(hoverTime) }}</span>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnMounted, useIntersectionObserver, useLocalStorage, useTimeoutFn } from "@vueuse/core";
import { Primitive, useForwardExpose } from "reka-ui";
import { computed, ref, shallowRef, watch } from "vue";

import AudioPlayerCover from "./AudioPlayerCover.vue";
import AudioPlayerPlay from "./AudioPlayerPlay.vue";
import AudioPlayerSeek from "./AudioPlayerSeek.vue";
import AudioPlayerSpeed from "./AudioPlayerSpeed.vue";
import AudioPlayerTime from "./AudioPlayerTime.vue";
import AudioPlayerVolume from "./AudioPlayerVolume.vue";
import { provideAudioPlayerContext } from "./context";
import { AUDIO_SPEEDS } from "./format";
import type { AudioMarker, AudioPlayerEmits, AudioPlayerProps } from "./types";
import { useAudio } from "./useAudio";

const props = withDefaults(defineProps<AudioPlayerProps>(), {
  as: "div",
  defaultRate: 1,
  exclusive: true,
});
const emit = defineEmits<AudioPlayerEmits>();

defineSlots<{
  /** The parts of the player. Without it, you get the cover, title, description, seek, play, time, volume and speed. */
  default?: (props: { playing: boolean; currentTime: number; duration: number }) => unknown;
}>();

const rateModel = defineModel<number | undefined>("rate", { default: undefined });
const rate = computed({
  get: () => rateModel.value ?? props.defaultRate,
  set: (value) => (rateModel.value = value),
});

// Read after mount, so the server and the client render the same first.
const saved = useLocalStorage(
  "sulaf:audio-player",
  { volume: 1, muted: false, rate: 0 },
  { initOnMounted: true, mergeDefaults: true },
);
tryOnMounted(() => {
  if (props.rememberRate && saved.value.rate) rate.value = saved.value.rate;
});
watch(rate, (value) => {
  if (props.rememberRate && value) saved.value.rate = value;
});

function setVolume(level: number) {
  const next = Math.min(Math.max(level, 0), 1);
  // Dragged to nothing, it mutes and keeps the last level.
  if (next) saved.value.volume = next;
  saved.value.muted = !next;
}

function toggleMute() {
  if (saved.value.muted) saved.value.volume = Math.max(saved.value.volume, 0.1);
  saved.value.muted = !saved.value.muted;
}

const { forwardRef, currentElement } = useForwardExpose();

// A file is large, so it loads only when the player comes near the screen.
const seen = ref(false);
const { stop } = useIntersectionObserver(
  currentElement,
  ([entry]) => {
    if (!entry?.isIntersecting) return;
    seen.value = true;
    stop();
  },
  { rootMargin: "200px" },
);

const audio = useAudio(() => props.src, {
  enabled: seen,
  loop: () => props.loop,
  rate: () => rate.value,
  exclusive: () => props.exclusive,
  volume: () => saved.value.volume,
  muted: () => saved.value.muted,
  onPlay: () => emit("play"),
  onPause: () => emit("pause"),
  onEnded: () => emit("ended"),
  onReady: (duration) => emit("ready", duration),
  onError: (error) => emit("error", error),
});

const speeds = shallowRef(AUDIO_SPEEDS);

provideAudioPlayerContext({
  ...audio,
  title: computed(() => props.title),
  cover: computed(() => props.cover),
  markers: shallowRef<AudioMarker[]>([]),
  speeds,
  disableAnimation: computed(() => props.disableAnimation),
  setRate: (value) => (rate.value = value),
  volume: computed(() => saved.value.volume),
  muted: computed(() => saved.value.muted),
  setVolume,
  toggleMute,
});

function stepRate(step: 1 | -1) {
  const current = rate.value;
  const next =
    step > 0
      ? speeds.value.find((speed) => speed > current)
      : speeds.value.filter((speed) => speed < current).pop();
  if (!next) return;
  rate.value = next;
  announced.value = `Speed ${next} times`;
  show(`${next}×`);
}

// A key changes these where you may not see or hear it, so it is also said.
const announced = ref("");

// What a key just did, shown over the player for a moment.
const feedback = ref("");
// The seconds in that message, so repeated presses add up.
let skipped = 0;
const { start: hideLater } = useTimeoutFn(
  () => {
    feedback.value = "";
    skipped = 0;
  },
  650,
  { immediate: false },
);

function show(text: string, seconds = 0) {
  feedback.value = text;
  skipped = seconds;
  hideLater();
}

// Not said: the seek slider already has the new time.
function skip(seconds: number) {
  if (!audio.duration.value) return;
  audio.seekBy(seconds);
  const total = Math.sign(skipped) === Math.sign(seconds) ? skipped + seconds : seconds;
  show(`${total > 0 ? "+" : "−"}${Math.abs(total)} seconds`, total);
}

const volumeText = () =>
  saved.value.muted ? "Muted" : `Volume ${Math.round(saved.value.volume * 100)}%`;

function stepVolume(step: number) {
  if (saved.value.muted && step > 0) toggleMute();
  else setVolume((saved.value.muted ? 0 : saved.value.volume) + step);
  announced.value = volumeText();
  show(announced.value);
}

function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target as HTMLElement;
  if (target.closest("input, textarea, [contenteditable], [role='listbox'], [role='menu']")) return;
  const key = event.key.toLowerCase();
  // A focused button keeps Space, and a focused slider keeps the arrows.
  if (key === " " && target.closest("button, a, [role='combobox']")) return;
  if (key.startsWith("arrow") && target.closest("[role='slider'], [role='combobox']")) return;
  const actions: Record<string, () => void> = {
    " ": audio.toggle,
    k: audio.toggle,
    j: () => skip(-10),
    l: () => skip(10),
    arrowleft: () => skip(-5),
    arrowright: () => skip(5),
    "<": () => stepRate(-1),
    ">": () => stepRate(1),
    arrowup: () => stepVolume(0.05),
    arrowdown: () => stepVolume(-0.05),
    // The button's new name says it, so it is only shown.
    m: () => {
      toggleMute();
      show(volumeText());
    },
    home: () => audio.seek(0),
    end: () => audio.seek(audio.duration.value),
  };
  // 0 to 9 jump to 0% to 90%.
  const action = "0123456789".includes(key)
    ? () => audio.seek((Number(key) / 10) * audio.duration.value)
    : actions[key];
  if (!action) return;
  event.preventDefault();
  action();
}
</script>

<template>
  <Primitive
    :ref="forwardRef"
    :as="as"
    :as-child="asChild"
    role="group"
    tabindex="-1"
    :aria-label="label ?? title ?? 'Audio player'"
    :aria-busy="audio.status.value === 'loading' || undefined"
    data-slot="audio-player"
    :data-status="audio.status.value"
    :data-playing="audio.playing.value ? '' : undefined"
    :class="
      cn(
        'bg-muted/40 @container relative flex w-full min-w-0 flex-col gap-3 rounded-xl p-4 outline-none',
        'focus-visible:ring-ring/50 focus-visible:ring-3',
        props.class,
      )
    "
    @keydown="onKeydown"
  >
    <slot
      :playing="audio.playing.value"
      :current-time="audio.currentTime.value"
      :duration="audio.duration.value"
    >
      <div v-if="cover || title || description" class="flex min-w-0 items-center gap-3">
        <AudioPlayerCover v-if="cover" />
        <div class="min-w-0">
          <p v-if="title" class="truncate text-sm font-medium" :title="title">{{ title }}</p>
          <p v-if="description" class="text-muted-foreground truncate text-sm" :title="description">
            {{ description }}
          </p>
        </div>
      </div>
      <AudioPlayerSeek />
      <div class="flex flex-wrap items-center gap-2">
        <AudioPlayerPlay />
        <AudioPlayerTime />
        <AudioPlayerVolume class="ms-auto" />
        <AudioPlayerSpeed />
      </div>
    </slot>
    <span class="sr-only" aria-live="polite">{{ announced }}</span>
    <Transition
      :css="!disableAnimation"
      enter-active-class="transition-opacity duration-160 ease-[cubic-bezier(0.16,1,0.3,1)]"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-120 ease-[cubic-bezier(0.16,1,0.3,1)]"
      leave-to-class="opacity-0"
    >
      <span
        v-if="feedback"
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 top-2 z-20 flex justify-center"
      >
        <span
          class="bg-popover text-popover-foreground ring-foreground/10 rounded-full px-3 py-1 text-xs font-medium tabular-nums shadow-md ring-1"
          >{{ feedback }}</span
        >
      </span>
    </Transition>
    <!-- It stays in the page, so the message is announced when it appears. -->
    <p
      role="alert"
      :class="audio.status.value === 'error' ? 'text-destructive w-full text-xs' : 'sr-only'"
    >
      {{
        audio.status.value === "error"
          ? "Couldn’t load this audio. Check your connection and reload the page."
          : ""
      }}
    </p>
  </Primitive>
</template>

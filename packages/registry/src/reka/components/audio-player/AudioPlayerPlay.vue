<script setup lang="ts">
import { Loader2, PlayIcon, RotateCwIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, refDebounced } from "@vueuse/core";
import { computed } from "vue";

import { injectAudioPlayerContext } from "./context";
import type { AudioPlayerPlayProps } from "./types";

const props = withDefaults(defineProps<AudioPlayerPlayProps>(), { as: "button", size: "icon" });
const delegated = reactiveOmit(props, "class", "label", "disabled");
const player = injectAudioPlayerContext();

const loading = computed(() => player.status.value === "loading");
// A spinner only for a load that takes long, so a quick one does not flash.
const waited = refDebounced(loading, 500);
const name = computed(() =>
  player.playing.value ? "Pause" : player.ended.value ? "Replay" : "Play",
);
const icon = computed(() => (loading.value && waited.value ? "loading" : name.value.toLowerCase()));
// The icons share one cell and trade places. One leaves faster than the next one enters.
const iconClass = (id: string) =>
  cn(
    "col-start-1 row-start-1",
    !player.disableAnimation.value &&
      "motion-safe:transition-[opacity,scale] motion-safe:duration-160",
    icon.value !== id && "scale-70 opacity-0",
    icon.value !== id && !player.disableAnimation.value && "motion-safe:duration-140",
  );
</script>

<template>
  <Button
    v-bind="delegated"
    type="button"
    :aria-label="label ?? name"
    aria-keyshortcuts="k"
    :disabled="disabled"
    :aria-disabled="player.status.value !== 'ready' || undefined"
    data-slot="audio-player-play"
    :class="
      cn(
        'grid shrink-0 place-items-center rounded-full pointer-coarse:size-11 aria-disabled:opacity-50',
        props.class,
      )
    "
    @click="player.toggle()"
  >
    <span aria-hidden="true" :class="iconClass('loading')">
      <Loader2 :class="loading && !player.disableAnimation.value && 'motion-safe:animate-spin'" />
    </span>
    <!-- The icon list has no pause icon, so it is drawn here. -->
    <span aria-hidden="true" :class="iconClass('pause')">
      <svg viewBox="0 0 24 24" fill="currentColor" class="size-4">
        <rect x="6" y="4" width="4" height="16" rx="1" />
        <rect x="14" y="4" width="4" height="16" rx="1" />
      </svg>
    </span>
    <span aria-hidden="true" :class="iconClass('play')">
      <PlayIcon class="fill-current" />
    </span>
    <span aria-hidden="true" :class="iconClass('replay')">
      <RotateCwIcon />
    </span>
  </Button>
</template>

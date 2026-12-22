<script setup lang="ts">
import { Skeleton } from "@sulaf/ui/components/ui/skeleton";
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnMounted } from "@vueuse/core";
import { SliderRoot, SliderThumb, SliderTrack } from "reka-ui";
import { computed } from "vue";

import {
  AudioPlayerHover,
  injectAudioPlayerContext,
  seekValueText,
  useSeekSlider,
} from "../audio-player";
import AudioWaveformBars from "./AudioWaveformBars.vue";
import type { AudioWaveformProps } from "./types";

const props = withDefaults(defineProps<AudioWaveformProps>(), { label: "Seek" });
const player = injectAudioPlayerContext();
defineSlots<{
  /** Parts that sit on the waveform, such as `AudioWaveformLoop`. */
  default?: () => unknown;
}>();

tryOnMounted(player.loadPeaks);

const { value, hover, onPointerDown, onPointerMove, onPointerLeave, onUpdate } =
  useSeekSlider(player);
const progress = computed(() => (player.duration.value ? value.value / player.duration.value : 0));
</script>

<template>
  <!-- Time runs from the left in every language, as on media controls. -->
  <div dir="ltr" data-slot="audio-waveform" :class="cn('relative h-16 w-full', props.class)">
    <Skeleton
      v-if="!player.peaks.value && !player.peaksFailed.value && player.status.value !== 'error'"
      :class="
        cn(
          'absolute inset-0 motion-reduce:animate-none',
          player.disableAnimation.value && 'animate-none',
        )
      "
    />
    <template v-else-if="player.peaks.value">
      <AudioWaveformBars :peaks="player.peaks.value" :progress="progress" />
      <SliderRoot
        dir="ltr"
        :model-value="[value]"
        :max="player.duration.value || 1"
        :step="1"
        :disabled="disabled"
        class="absolute inset-0 flex cursor-pointer touch-none items-center select-none data-[disabled]:cursor-default"
        @update:model-value="onUpdate"
        @pointerdown.capture="onPointerDown"
        @pointermove="onPointerMove"
        @pointerleave="onPointerLeave"
      >
        <SliderTrack class="h-full grow" />
        <SliderThumb
          :aria-label="label"
          :aria-valuenow="Math.floor(value)"
          :aria-valuetext="seekValueText(value, player.duration.value, player.markers.value)"
          class="bg-foreground ring-ring/50 block h-8 w-0.5 rounded-full outline-none focus-visible:ring-3"
        />
      </SliderRoot>
      <span
        v-if="hover !== null"
        class="bg-foreground/30 pointer-events-none absolute inset-y-0 w-px"
        :style="{ left: `${hover * 100}%` }"
      />
      <AudioPlayerHover :fraction="hover" />
      <slot />
    </template>
  </div>
</template>

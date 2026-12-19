<script setup lang="ts">
import { Volume2Icon, VolumeOffIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from "reka-ui";
import { computed } from "vue";

import { injectMediaPlayerContext } from "./context";
import MediaPlayerButton from "./MediaPlayerButton.vue";
import MediaPlayerIconSwap from "./MediaPlayerIconSwap.vue";
import type { MediaPlayerVolumeProps } from "./types";

const props = defineProps<MediaPlayerVolumeProps>();
const player = injectMediaPlayerContext();

const silent = computed(() => player.muted.value || player.volume.value === 0);
const level = computed(() => (silent.value ? 0 : Math.round(player.volume.value * 100)));

function onUpdate(values: number[] | undefined) {
  const percent = values?.[0];
  if (percent === undefined) return;
  player.run((store) => {
    store.setVolume(percent / 100);
    store.setMuted(percent === 0);
  });
}
</script>

<template>
  <div
    v-if="player.volumeAvailability.value !== 'unsupported'"
    data-slot="media-player-volume"
    :class="cn('group/volume flex items-center', props.class)"
  >
    <MediaPlayerButton
      :label="props.label ?? (silent ? 'Unmute' : 'Mute')"
      :disabled="disabled || !player.store.value"
      @click="player.toggleMuted()"
    >
      <MediaPlayerIconSwap :active="silent">
        <Volume2Icon />
        <template #active><VolumeOffIcon /></template>
      </MediaPlayerIconSwap>
    </MediaPlayerButton>
    <!-- The slider opens on hover and when focus is inside. Its width moves, so the time makes room. -->
    <div
      :class="
        cn(
          'w-0 overflow-hidden opacity-0 group-focus-within/volume:w-24 group-focus-within/volume:opacity-100 group-hover/volume:w-24 group-hover/volume:opacity-100',
          !player.disableAnimation.value &&
            'duration-140 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-within/volume:duration-200 group-hover/volume:duration-200 motion-safe:transition-[width,opacity] motion-reduce:transition-opacity',
        )
      "
    >
      <!-- Reka parts, not `Slider`: the name must sit on the thumb, which has the role. -->
      <SliderRoot
        :model-value="[level]"
        :max="100"
        :step="1"
        :disabled="disabled || player.volumeAvailability.value === 'unavailable'"
        class="relative mx-2 flex h-6 w-20 touch-none items-center select-none data-[disabled]:opacity-50"
        @update:model-value="onUpdate"
      >
        <SliderTrack class="relative h-1.5 grow overflow-hidden rounded-full bg-muted">
          <SliderRange class="absolute h-full bg-primary" />
        </SliderTrack>
        <SliderThumb
          aria-label="Volume"
          class="block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden"
        />
      </SliderRoot>
    </div>
  </div>
</template>

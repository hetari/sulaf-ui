<script setup lang="ts">
import { Volume2Icon, VolumeOffIcon } from "@lucide/vue";
import { Slider } from "@sulaf/ui/components/ui/slider";
import { cn } from "@sulaf/ui/lib/utils";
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
      <Slider
        :model-value="[level]"
        :max="100"
        :step="1"
        :disabled="disabled || player.volumeAvailability.value === 'unavailable'"
        aria-label="Volume"
        class="mx-2 w-20"
        @update:model-value="onUpdate"
      />
    </div>
  </div>
</template>

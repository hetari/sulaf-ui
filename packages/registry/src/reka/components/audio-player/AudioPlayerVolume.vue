<script setup lang="ts">
import { Volume2Icon, VolumeOffIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from "reka-ui";
import { computed } from "vue";

import { injectAudioPlayerContext } from "./context";
import type { AudioPlayerVolumeProps } from "./types";

const props = withDefaults(defineProps<AudioPlayerVolumeProps>(), { label: "Volume" });
const player = injectAudioPlayerContext();

const level = computed(() => (player.muted.value ? 0 : player.volume.value));
const percent = computed(() => Math.round(level.value * 100));
</script>

<template>
  <!-- The slider opens on hover and on focus. A phone has its own volume buttons, and a
       narrow player has no room for it: the button and the arrow keys stay. Its width is
       animated, so the controls beside it move over instead of being covered. -->
  <div
    data-slot="audio-player-volume"
    :class="cn('group/volume flex shrink-0 items-center', props.class)"
  >
    <Button
      type="button"
      variant="ghost"
      size="icon"
      class="shrink-0 pointer-coarse:size-11"
      :aria-label="player.muted.value ? 'Unmute' : 'Mute'"
      aria-keyshortcuts="m"
      :disabled="disabled"
      @click="player.toggleMute()"
    >
      <VolumeOffIcon v-if="!percent" aria-hidden="true" />
      <Volume2Icon v-else aria-hidden="true" />
    </Button>
    <SliderRoot
      dir="ltr"
      :model-value="[percent]"
      :max="100"
      :step="5"
      :disabled="disabled"
      :class="
        cn(
          'relative flex h-8 w-0 touch-none items-center overflow-hidden opacity-0 select-none group-focus-within/volume:w-22 group-focus-within/volume:px-2 group-focus-within/volume:opacity-100 group-hover/volume:w-22 group-hover/volume:px-2 group-hover/volume:opacity-100 pointer-coarse:hidden @max-sm:hidden',
          !player.disableAnimation.value &&
            'motion-safe:transition-[width,padding,opacity] motion-safe:duration-200',
        )
      "
      @update:model-value="(values) => player.setVolume(values![0]! / 100)"
    >
      <SliderTrack class="bg-foreground/15 relative h-1 grow overflow-hidden rounded-full">
        <SliderRange class="bg-primary absolute h-full" />
      </SliderTrack>
      <SliderThumb
        :aria-label="label"
        :aria-valuetext="percent ? `${percent}%` : 'Muted'"
        class="bg-primary ring-ring/50 block size-3 rounded-full shadow-sm outline-none focus-visible:ring-3"
      />
    </SliderRoot>
  </div>
</template>

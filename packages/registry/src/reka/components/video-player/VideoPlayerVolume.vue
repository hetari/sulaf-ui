<script setup lang="ts">
import { Volume2Icon, VolumeOffIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { SliderRange, SliderRoot, SliderThumb, SliderTrack, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerSliderEmits, VideoPlayerVolumeProps } from "./types";
import VideoPlayerButton from "./VideoPlayerButton.vue";
import VideoPlayerIconSwap from "./VideoPlayerIconSwap.vue";

const props = withDefaults(defineProps<VideoPlayerVolumeProps>(), {
  step: 1,
  sliderLabel: "Volume",
});
const emit = defineEmits<VideoPlayerSliderEmits>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "label", "sliderLabel", "disabled"));
const player = injectVideoPlayerContext();

const silent = computed(() => player.level.value === 0);
const percent = computed(() => Math.round(player.level.value * 100));

function onUpdate(values: number[] | undefined) {
  if (values?.[0] === undefined) return;
  player.setLevel(values[0] / 100);
  emit("update:modelValue", values);
}
</script>

<template>
  <div
    v-if="player.volumeAvailability.value !== 'unsupported'"
    data-slot="video-player-volume"
    :class="cn('group/volume flex items-center', props.class)"
  >
    <VideoPlayerButton
      shortcut="m"
      :label="props.label ?? (silent ? 'Unmute' : 'Mute')"
      :disabled="disabled || !player.store.value"
      @click="player.toggleMuted()"
    >
      <VideoPlayerIconSwap :active="silent">
        <Volume2Icon />
        <template #active><VolumeOffIcon /></template>
      </VideoPlayerIconSwap>
    </VideoPlayerButton>
    <!-- The slider opens on hover and when focus is inside. Its width moves, so the time makes room. -->
    <div
      :class="
        cn(
          // Phones set the volume with their buttons.
          'pointer-coarse:hidden w-0 overflow-hidden opacity-0 group-focus-within/volume:w-24 group-focus-within/volume:opacity-100 group-hover/volume:w-24 group-hover/volume:opacity-100',
          !player.disableAnimation.value &&
            'duration-140 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-within/volume:duration-200 group-hover/volume:duration-200 motion-safe:transition-[width,opacity] motion-reduce:transition-opacity',
        )
      "
    >
      <!-- Reka parts, not `Slider`: the name must sit on the thumb, which has the role. -->
      <SliderRoot
        v-bind="forwarded"
        :model-value="[percent]"
        :max="100"
        :disabled="disabled || player.volumeAvailability.value === 'unavailable'"
        class="relative mx-2 flex h-6 w-20 touch-none items-center select-none data-[disabled]:opacity-50"
        @update:model-value="onUpdate"
        @value-commit="emit('valueCommit', $event)"
      >
        <SliderTrack class="relative h-1.5 grow overflow-hidden rounded-full bg-muted">
          <SliderRange class="absolute h-full bg-primary" />
        </SliderTrack>
        <SliderThumb
          :aria-label="props.sliderLabel"
          :aria-valuetext="silent ? 'Muted' : `${percent}%`"
          class="block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm ring-ring/50 motion-safe:transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden"
        />
      </SliderRoot>
    </div>
  </div>
</template>

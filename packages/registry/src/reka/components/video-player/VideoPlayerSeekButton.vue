<script setup lang="ts">
import { RotateCwIcon } from "@lucide/vue";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerSeekButtonProps } from "./types";
import VideoPlayerButton from "./VideoPlayerButton.vue";

const props = withDefaults(defineProps<VideoPlayerSeekButtonProps>(), { seconds: 10 });
const forwarded = useForwardProps(reactiveOmit(props, "seconds"));
const player = injectVideoPlayerContext();

const back = computed(() => props.seconds < 0);
const label = computed(
  () => props.label ?? `${back.value ? "Back" : "Forward"} ${Math.abs(props.seconds)} seconds`,
);
</script>

<template>
  <VideoPlayerButton
    v-bind="forwarded"
    data-slot="video-player-seek-button"
    :label="label"
    :disabled="disabled || !player.duration.value"
    :class="['group/seek-button', props.class]"
    @click="player.seekBy(seconds)"
  >
    <!-- The press turns the arrow the way it points. -->
    <RotateCwIcon
      :class="[
        back && '-scale-x-100',
        !player.disableAnimation.value && [
          'motion-safe:transition-[rotate] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
          back
            ? 'motion-safe:group-active/seek-button:-rotate-45'
            : 'motion-safe:group-active/seek-button:rotate-45',
        ],
      ]"
    />
  </VideoPlayerButton>
</template>

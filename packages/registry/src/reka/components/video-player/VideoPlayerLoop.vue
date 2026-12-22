<script setup lang="ts">
import { RepeatIcon } from "@lucide/vue";
import { useForwardProps } from "reka-ui";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerButtonProps } from "./types";
import VideoPlayerButton from "./VideoPlayerButton.vue";

const props = defineProps<VideoPlayerButtonProps>();
const forwarded = useForwardProps(props);
const player = injectVideoPlayerContext();
</script>

<template>
  <VideoPlayerButton
    v-bind="forwarded"
    data-slot="video-player-loop"
    :label="props.label ?? 'Loop'"
    :pressed="player.loop.value"
    :disabled="disabled || !player.store.value"
    :class="props.class"
    @click="player.toggleLoop()"
  >
    <!-- The arrows go half a turn around. The icon looks the same at both ends. -->
    <RepeatIcon
      :class="
        !player.disableAnimation.value && [
          'motion-safe:transition-[rotate] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.77,0,0.175,1)]',
          player.loop.value && 'motion-safe:rotate-180',
        ]
      "
    />
  </VideoPlayerButton>
</template>

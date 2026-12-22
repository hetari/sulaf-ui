<script setup lang="ts">
import { PauseIcon, PlayIcon } from "@lucide/vue";
import { useForwardProps } from "reka-ui";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerButtonProps } from "./types";
import VideoPlayerButton from "./VideoPlayerButton.vue";
import VideoPlayerIconSwap from "./VideoPlayerIconSwap.vue";

const props = defineProps<VideoPlayerButtonProps>();
const forwarded = useForwardProps(props);
const player = injectVideoPlayerContext();
</script>

<template>
  <VideoPlayerButton
    v-bind="forwarded"
    data-slot="video-player-play"
    shortcut="k"
    :label="props.label ?? (player.ended.value ? 'Replay' : player.paused.value ? 'Play' : 'Pause')"
    :disabled="disabled || !player.store.value"
    :class="props.class"
    @click="player.togglePlay()"
  >
    <VideoPlayerIconSwap :active="!player.paused.value">
      <PlayIcon class="fill-current" />
      <template #active>
        <PauseIcon class="fill-current" />
      </template>
    </VideoPlayerIconSwap>
  </VideoPlayerButton>
</template>

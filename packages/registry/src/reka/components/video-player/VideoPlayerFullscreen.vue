<script setup lang="ts">
import { MaximizeIcon, MinimizeIcon } from "@lucide/vue";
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
    v-if="player.fullscreenAvailability.value !== 'unsupported'"
    data-slot="video-player-fullscreen"
    shortcut="f"
    :label="props.label ?? (player.fullscreen.value ? 'Exit fullscreen' : 'Fullscreen')"
    :disabled="disabled || player.fullscreenAvailability.value === 'unavailable'"
    :class="props.class"
    @click="player.toggleFullscreen()"
  >
    <VideoPlayerIconSwap :active="player.fullscreen.value">
      <MaximizeIcon />
      <template #active><MinimizeIcon /></template>
    </VideoPlayerIconSwap>
  </VideoPlayerButton>
</template>

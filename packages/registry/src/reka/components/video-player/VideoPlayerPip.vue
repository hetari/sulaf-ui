<script setup lang="ts">
import { MonitorIcon } from "@lucide/vue";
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
    v-if="player.pipAvailability.value === 'available'"
    data-slot="video-player-pip"
    shortcut="i"
    :label="props.label ?? 'Picture-in-picture'"
    :pressed="player.pip.value"
    :disabled="disabled"
    :class="props.class"
    @click="
      player.run((s) => (player.pip.value ? s.exitPictureInPicture() : s.requestPictureInPicture()))
    "
  >
    <MonitorIcon />
  </VideoPlayerButton>
</template>

<script setup lang="ts">
import { CaptionsIcon } from "@lucide/vue";
import { useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext } from "./context";
import type { VideoPlayerButtonProps } from "./types";
import VideoPlayerButton from "./VideoPlayerButton.vue";

const props = defineProps<VideoPlayerButtonProps>();
const forwarded = useForwardProps(props);
const player = injectVideoPlayerContext();

// Shown only when the media has captions or subtitles.
const available = computed(() =>
  player.textTracks.value.some((track) => track.kind === "captions" || track.kind === "subtitles"),
);
</script>

<template>
  <VideoPlayerButton
    v-bind="forwarded"
    v-if="available"
    data-slot="video-player-captions"
    shortcut="c"
    :label="props.label ?? 'Captions'"
    :pressed="player.subtitlesShowing.value"
    :disabled="disabled"
    :class="props.class"
    @click="player.run((s) => s.toggleSubtitles())"
  >
    <CaptionsIcon />
  </VideoPlayerButton>
</template>

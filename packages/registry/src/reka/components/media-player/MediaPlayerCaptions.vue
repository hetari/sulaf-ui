<script setup lang="ts">
import { CaptionsIcon } from "@lucide/vue";
import { computed } from "vue";

import { injectMediaPlayerContext } from "./context";
import MediaPlayerButton from "./MediaPlayerButton.vue";
import type { MediaPlayerButtonProps } from "./types";

const props = defineProps<MediaPlayerButtonProps>();
const player = injectMediaPlayerContext();

// Shown only when the media has captions or subtitles.
const available = computed(() =>
  player.textTracks.value.some((track) => track.kind === "captions" || track.kind === "subtitles"),
);
</script>

<template>
  <MediaPlayerButton
    v-if="available"
    data-slot="media-player-captions"
    :label="props.label ?? 'Captions'"
    :pressed="player.subtitlesShowing.value"
    :disabled="disabled"
    :class="[props.class, player.subtitlesShowing.value && 'text-primary']"
    @click="player.run((s) => s.toggleSubtitles())"
  >
    <CaptionsIcon />
  </MediaPlayerButton>
</template>

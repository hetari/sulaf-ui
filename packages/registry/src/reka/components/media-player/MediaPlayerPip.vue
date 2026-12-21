<script setup lang="ts">
import { MonitorIcon } from "@lucide/vue";

import { injectMediaPlayerContext } from "./context";
import MediaPlayerButton from "./MediaPlayerButton.vue";
import type { MediaPlayerButtonProps } from "./types";

const props = defineProps<MediaPlayerButtonProps>();
const player = injectMediaPlayerContext();
</script>

<template>
  <MediaPlayerButton
    v-if="player.pipAvailability.value === 'available'"
    data-slot="media-player-pip"
    :label="props.label ?? (player.pip.value ? 'Exit picture-in-picture' : 'Picture-in-picture')"
    :pressed="player.pip.value"
    :disabled="disabled"
    :class="props.class"
    @click="
      player.run((s) => (player.pip.value ? s.exitPictureInPicture() : s.requestPictureInPicture()))
    "
  >
    <MonitorIcon />
  </MediaPlayerButton>
</template>

<script setup lang="ts">
import { MaximizeIcon, MinimizeIcon } from "@lucide/vue";

import { injectMediaPlayerContext } from "./context";
import MediaPlayerButton from "./MediaPlayerButton.vue";
import MediaPlayerIconSwap from "./MediaPlayerIconSwap.vue";
import type { MediaPlayerButtonProps } from "./types";

const props = defineProps<MediaPlayerButtonProps>();
const player = injectMediaPlayerContext();
</script>

<template>
  <MediaPlayerButton
    v-if="player.fullscreenAvailability.value !== 'unsupported'"
    data-slot="media-player-fullscreen"
    :label="props.label ?? (player.fullscreen.value ? 'Exit fullscreen' : 'Fullscreen')"
    :disabled="disabled || player.fullscreenAvailability.value === 'unavailable'"
    :class="props.class"
    @click="player.toggleFullscreen()"
  >
    <MediaPlayerIconSwap :active="player.fullscreen.value">
      <MaximizeIcon />
      <template #active><MinimizeIcon /></template>
    </MediaPlayerIconSwap>
  </MediaPlayerButton>
</template>

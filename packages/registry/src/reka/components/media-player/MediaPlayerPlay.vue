<script setup lang="ts">
import { PlayIcon } from "@lucide/vue";

import { injectMediaPlayerContext } from "./context";
import MediaPlayerButton from "./MediaPlayerButton.vue";
import MediaPlayerIconSwap from "./MediaPlayerIconSwap.vue";
import type { MediaPlayerButtonProps } from "./types";

const props = defineProps<MediaPlayerButtonProps>();
const player = injectMediaPlayerContext();
</script>

<template>
  <MediaPlayerButton
    data-slot="media-player-play"
    :label="props.label ?? (player.paused.value ? 'Play' : 'Pause')"
    :disabled="disabled || !player.store.value"
    :class="props.class"
    @click="player.togglePlay()"
  >
    <MediaPlayerIconSwap :active="!player.paused.value">
      <PlayIcon class="fill-current" />
      <template #active>
        <!-- The icon list has no pause icon, so it is drawn here. -->
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      </template>
    </MediaPlayerIconSwap>
  </MediaPlayerButton>
</template>

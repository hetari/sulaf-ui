<script setup lang="ts">
import { RepeatIcon } from "@lucide/vue";

import { injectMediaPlayerContext } from "./context";
import MediaPlayerButton from "./MediaPlayerButton.vue";
import type { MediaPlayerButtonProps } from "./types";

const props = defineProps<MediaPlayerButtonProps>();
const player = injectMediaPlayerContext();
</script>

<template>
  <MediaPlayerButton
    data-slot="media-player-loop"
    :label="props.label ?? 'Loop'"
    :pressed="player.loop.value"
    :disabled="disabled || !player.store.value"
    :class="[props.class, player.loop.value && 'bg-accent text-primary']"
    @click="player.toggleLoop()"
  >
    <RepeatIcon />
  </MediaPlayerButton>
</template>

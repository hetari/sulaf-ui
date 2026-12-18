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
    <!-- The arrows go half a turn around. The icon looks the same at both ends. -->
    <RepeatIcon
      :class="
        !player.disableAnimation.value && [
          'motion-safe:transition-[rotate] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.77,0,0.175,1)]',
          player.loop.value && 'motion-safe:rotate-180',
        ]
      "
    />
  </MediaPlayerButton>
</template>

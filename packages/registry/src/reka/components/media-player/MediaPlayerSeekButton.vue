<script setup lang="ts">
import { RotateCwIcon } from "@lucide/vue";
import { computed } from "vue";

import { injectMediaPlayerContext } from "./context";
import MediaPlayerButton from "./MediaPlayerButton.vue";
import type { MediaPlayerSeekButtonProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerSeekButtonProps>(), { seconds: 10 });
const player = injectMediaPlayerContext();

const back = computed(() => props.seconds < 0);
const label = computed(
  () =>
    props.label ?? `Seek ${back.value ? "backward" : "forward"} ${Math.abs(props.seconds)} seconds`,
);
</script>

<template>
  <MediaPlayerButton
    data-slot="media-player-seek-button"
    :label="label"
    :disabled="disabled || !player.duration.value"
    :class="['group/seek-button', props.class]"
    @click="player.seekBy(seconds)"
  >
    <!-- The press turns the arrow the way it points. -->
    <RotateCwIcon
      :class="[
        back && '-scale-x-100',
        !player.disableAnimation.value && [
          'motion-safe:transition-[rotate] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
          back
            ? 'motion-safe:group-active/seek-button:-rotate-45'
            : 'motion-safe:group-active/seek-button:rotate-45',
        ],
      ]"
    />
  </MediaPlayerButton>
</template>

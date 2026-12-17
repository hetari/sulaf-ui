<script setup lang="ts">
import type {
  MediaPlayerAudioProps,
  MediaPlayerControlsProps,
} from "@sulaf/registry/reka/components/media-player";
import { reactiveOmit } from "@vueuse/core";

type Props = MediaPlayerAudioProps & {
  /** Hide the controls while playing, after a short time without activity. */
  autoHide?: MediaPlayerControlsProps["autoHide"];
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://www.w3schools.com/html/horse.mp3",
  autoHide: false,
});
const audio = reactiveOmit(props, "autoHide");
</script>

<template>
  <MediaPlayer class="aspect-auto max-w-2xl bg-transparent" label="Demo audio">
    <MediaPlayerAudio v-bind="audio" />
    <MediaPlayerControls :auto-hide="props.autoHide" class="bg-muted static w-full">
      <MediaPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <MediaPlayerPlay />
        <MediaPlayerSeekButton :seconds="-10" />
        <MediaPlayerSeekButton :seconds="10" />
        <MediaPlayerVolume />
        <MediaPlayerTime />
        <div class="ms-auto flex items-center gap-1">
          <MediaPlayerLoop />
          <MediaPlayerSettings />
        </div>
      </div>
    </MediaPlayerControls>
  </MediaPlayer>
</template>

<script setup lang="ts">
import type {
  MediaPlayerControlsProps,
  MediaPlayerProps,
  MediaPlayerVideoProps,
} from "@sulaf/registry/reka/components/media-player";
import { reactiveOmit } from "@vueuse/core";

type Props = MediaPlayerVideoProps & {
  /** Hide the controls while playing, after a short time without activity. */
  autoHide?: MediaPlayerControlsProps["autoHide"];
  /** The look of the player. */
  variant?: MediaPlayerProps["variant"];
  /** Turns all animation off. */
  disableAnimation?: MediaPlayerProps["disableAnimation"];
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  playsinline: true,
  autoHide: true,
  variant: "default",
});
const video = reactiveOmit(props, "autoHide", "variant", "disableAnimation");
</script>

<template>
  <MediaPlayer
    class="max-w-2xl"
    label="YouTube video"
    :variant="props.variant"
    :disable-animation="props.disableAnimation"
  >
    <MediaPlayerVideo v-bind="video" />
    <MediaPlayerBigPlay />
    <MediaPlayerLoading />
    <MediaPlayerError />
    <MediaPlayerControls :auto-hide="props.autoHide">
      <MediaPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <MediaPlayerPlay />
        <MediaPlayerSeekButton :seconds="-10" />
        <MediaPlayerSeekButton :seconds="10" />
        <MediaPlayerVolume />
        <MediaPlayerTime />
        <div class="ms-auto flex items-center gap-1">
          <MediaPlayerLoop />
          <MediaPlayerCaptions />
          <MediaPlayerSettings />
          <MediaPlayerPip />
          <MediaPlayerFullscreen />
        </div>
      </div>
    </MediaPlayerControls>
  </MediaPlayer>
</template>

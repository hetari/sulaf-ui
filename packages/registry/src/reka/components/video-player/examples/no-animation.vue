<script setup lang="ts">
import type {
  VideoPlayerControlsProps,
  VideoPlayerProps,
  VideoPlayerVideoProps,
} from "@sulaf/registry/reka/components/video-player";
import { reactiveOmit } from "@vueuse/core";

type Props = VideoPlayerVideoProps & {
  /** Hide the controls while playing, after a short time without activity. */
  autoHide?: VideoPlayerControlsProps["autoHide"];
  /** The look of the player. */
  variant?: VideoPlayerProps["variant"];
  /** Turns all animation off. */
  disableAnimation?: VideoPlayerProps["disableAnimation"];
};

const props = withDefaults(defineProps<Props>(), {
  muted: undefined,
  src: "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4",
  poster:
    "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2",
  playsinline: true,
  autoHide: true,
  disableAnimation: true,
  variant: "default",
});
const video = reactiveOmit(props, "autoHide", "variant", "disableAnimation");
</script>

<template>
  <VideoPlayer
    class="max-w-2xl"
    label="Demo video without animation"
    :variant="props.variant"
    :disable-animation="props.disableAnimation"
  >
    <VideoPlayerVideo v-bind="video" />
    <VideoPlayerBigPlay />
    <VideoPlayerLoading />
    <VideoPlayerError />
    <VideoPlayerControls :auto-hide="props.autoHide">
      <VideoPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <VideoPlayerPlay />
        <VideoPlayerSeekButton :seconds="-10" class="@max-sm/controls:hidden" />
        <VideoPlayerSeekButton :seconds="10" class="@max-sm/controls:hidden" />
        <VideoPlayerVolume />
        <VideoPlayerTime class="@max-sm/controls:hidden" />
        <div class="ms-auto flex items-center gap-1">
          <VideoPlayerLoop class="@max-sm/controls:hidden" />
          <VideoPlayerCaptions />
          <VideoPlayerSettings />
          <VideoPlayerPip class="@max-sm/controls:hidden" />
          <VideoPlayerFullscreen />
        </div>
      </div>
    </VideoPlayerControls>
  </VideoPlayer>
</template>

<script setup lang="ts">
import type {
  VideoPlayerProps,
  VideoPlayerVideoProps,
} from "@sulaf/registry/reka/components/video-player";
import { reactiveOmit } from "@vueuse/core";

type Props = VideoPlayerVideoProps & {
  /** Turns all animation off. */
  disableAnimation?: VideoPlayerProps["disableAnimation"];
};

const props = withDefaults(defineProps<Props>(), {
  muted: undefined,
  src: "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4",
  poster:
    "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2",
  playsinline: true,
});
const video = reactiveOmit(props, "disableAnimation");
</script>

<template>
  <div class="grid w-full max-w-2xl gap-6">
    <!-- default: a floating frosted bar -->
    <VideoPlayer variant="default" label="Default skin" :disable-animation="props.disableAnimation">
      <VideoPlayerVideo v-bind="video" />
      <VideoPlayerBigPlay />
      <VideoPlayerLoading />
      <VideoPlayerError />
      <VideoPlayerControls>
        <VideoPlayerSeek />
        <div class="flex flex-wrap items-center gap-1">
          <VideoPlayerPlay />
          <VideoPlayerVolume />
          <VideoPlayerTime />
          <div class="ms-auto flex items-center gap-1">
            <VideoPlayerSettings />
            <VideoPlayerFullscreen />
          </div>
        </div>
      </VideoPlayerControls>
    </VideoPlayer>

    <!-- neutral: a flat bar along the bottom edge -->
    <VideoPlayer variant="neutral" label="Neutral skin" :disable-animation="props.disableAnimation">
      <VideoPlayerVideo v-bind="video" />
      <VideoPlayerBigPlay />
      <VideoPlayerLoading />
      <VideoPlayerError />
      <VideoPlayerControls>
        <VideoPlayerSeek />
        <div class="flex flex-wrap items-center gap-1">
          <VideoPlayerPlay />
          <VideoPlayerSeekButton :seconds="-10" />
          <VideoPlayerSeekButton :seconds="10" />
          <VideoPlayerVolume />
          <VideoPlayerTime mode="remaining" />
          <div class="ms-auto flex items-center gap-1">
            <VideoPlayerCaptions />
            <VideoPlayerPip />
            <VideoPlayerSettings />
            <VideoPlayerFullscreen />
          </div>
        </div>
      </VideoPlayerControls>
    </VideoPlayer>

    <!-- minimal: a big play button and a bare progress bar -->
    <VideoPlayer variant="minimal" label="Minimal skin" :disable-animation="props.disableAnimation">
      <VideoPlayerVideo v-bind="video" />
      <VideoPlayerBigPlay />
      <VideoPlayerLoading />
      <VideoPlayerError />
      <VideoPlayerControls>
        <VideoPlayerSeek />
        <div class="flex flex-wrap items-center gap-1">
          <VideoPlayerPlay />
          <VideoPlayerVolume />
          <div class="ms-auto">
            <VideoPlayerFullscreen />
          </div>
        </div>
      </VideoPlayerControls>
    </VideoPlayer>
  </div>
</template>

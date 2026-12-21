<script setup lang="ts">
import type {
  MediaPlayerProps,
  MediaPlayerVideoProps,
} from "@sulaf/registry/reka/components/media-player";
import { reactiveOmit } from "@vueuse/core";

type Props = MediaPlayerVideoProps & {
  /** Turns all animation off. */
  disableAnimation?: MediaPlayerProps["disableAnimation"];
};

const props = withDefaults(defineProps<Props>(), {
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
    <MediaPlayer variant="default" label="Default skin" :disable-animation="props.disableAnimation">
      <MediaPlayerVideo v-bind="video" />
      <MediaPlayerBigPlay />
      <MediaPlayerLoading />
      <MediaPlayerError />
      <MediaPlayerControls>
        <MediaPlayerSeek />
        <div class="flex flex-wrap items-center gap-1">
          <MediaPlayerPlay />
          <MediaPlayerVolume />
          <MediaPlayerTime />
          <div class="ms-auto flex items-center gap-1">
            <MediaPlayerSettings />
            <MediaPlayerFullscreen />
          </div>
        </div>
      </MediaPlayerControls>
    </MediaPlayer>

    <!-- neutral: a flat bar along the bottom edge -->
    <MediaPlayer variant="neutral" label="Neutral skin" :disable-animation="props.disableAnimation">
      <MediaPlayerVideo v-bind="video" />
      <MediaPlayerBigPlay />
      <MediaPlayerLoading />
      <MediaPlayerError />
      <MediaPlayerControls>
        <MediaPlayerSeek />
        <div class="flex flex-wrap items-center gap-1">
          <MediaPlayerPlay />
          <MediaPlayerSeekButton :seconds="-10" />
          <MediaPlayerSeekButton :seconds="10" />
          <MediaPlayerVolume />
          <MediaPlayerTime mode="remaining" />
          <div class="ms-auto flex items-center gap-1">
            <MediaPlayerCaptions />
            <MediaPlayerPip />
            <MediaPlayerSettings />
            <MediaPlayerFullscreen />
          </div>
        </div>
      </MediaPlayerControls>
    </MediaPlayer>

    <!-- minimal: a big play button and a bare progress bar -->
    <MediaPlayer variant="minimal" label="Minimal skin" :disable-animation="props.disableAnimation">
      <MediaPlayerVideo v-bind="video" />
      <MediaPlayerBigPlay />
      <MediaPlayerLoading />
      <MediaPlayerError />
      <MediaPlayerControls>
        <MediaPlayerSeek />
        <div class="flex flex-wrap items-center gap-1">
          <MediaPlayerPlay />
          <MediaPlayerVolume />
          <div class="ms-auto">
            <MediaPlayerFullscreen />
          </div>
        </div>
      </MediaPlayerControls>
    </MediaPlayer>
  </div>
</template>

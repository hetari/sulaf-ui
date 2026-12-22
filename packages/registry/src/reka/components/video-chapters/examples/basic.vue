<script setup lang="ts">
import type {
  VideoPlayerProps,
  VideoPlayerVideoProps,
} from "@sulaf/registry/reka/components/video-player";
import { reactiveOmit } from "@vueuse/core";

type Props = VideoPlayerVideoProps & {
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
  crossorigin: "anonymous",
  playsinline: true,
  variant: "default",
});
const video = reactiveOmit(props, "variant", "disableAnimation");

const vtt = `WEBVTT

00:00.000 --> 00:12.000
Opening

00:12.000 --> 00:24.000
Highlights

00:24.000 --> 00:36.000
Closing`;
const chapters = `data:text/vtt;charset=utf-8,${encodeURIComponent(vtt)}`;
// Mux makes the storyboard. Any WebVTT file of `sheet.jpg#xywh=x,y,w,h` cues works.
const storyboard =
  "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/storyboard.vtt";
</script>

<template>
  <VideoPlayer
    class="max-w-2xl"
    label="Demo video with chapters"
    :variant="props.variant"
    :disable-animation="props.disableAnimation"
  >
    <VideoPlayerVideo v-bind="video">
      <track kind="chapters" :src="chapters" srclang="en" default />
      <track kind="metadata" label="thumbnails" :src="storyboard" default />
    </VideoPlayerVideo>
    <VideoPlayerBigPlay />
    <VideoPlayerLoading />
    <VideoPlayerError />
    <VideoPlayerFeedback />
    <VideoPlayerControls>
      <VideoPlayerSeek />
      <div class="flex items-center gap-1">
        <VideoPlayerPlay />
        <VideoPlayerVolume class="@max-sm/controls:hidden" />
        <VideoPlayerTime class="@max-sm/controls:hidden" />
        <VideoChapters />
        <div class="ms-auto flex items-center gap-1">
          <VideoPlayerSettings />
          <VideoPlayerFullscreen />
        </div>
      </div>
    </VideoPlayerControls>
  </VideoPlayer>
</template>

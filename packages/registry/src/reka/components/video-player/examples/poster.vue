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
  // A tiny image that shows at once, while the poster loads.
  placeholder:
    "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2&width=32",
  playsinline: true,
  preload: "none",
});
const video = reactiveOmit(props, "disableAnimation");
</script>

<template>
  <VideoPlayer class="max-w-2xl" label="Poster" :disable-animation="props.disableAnimation">
    <VideoPlayerVideo v-bind="video" />
    <VideoPlayerBigPlay />
    <VideoPlayerLoading />
    <VideoPlayerControls>
      <VideoPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <VideoPlayerPlay />
        <VideoPlayerTime />
        <div class="ms-auto"><VideoPlayerFullscreen /></div>
      </div>
    </VideoPlayerControls>
  </VideoPlayer>
</template>

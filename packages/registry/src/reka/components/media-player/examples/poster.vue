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
  // A tiny image that shows at once, while the poster loads.
  placeholder:
    "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2&width=32",
  playsinline: true,
  preload: "none",
});
const video = reactiveOmit(props, "disableAnimation");
</script>

<template>
  <MediaPlayer class="max-w-2xl" label="Poster" :disable-animation="props.disableAnimation">
    <MediaPlayerVideo v-bind="video" />
    <MediaPlayerBigPlay />
    <MediaPlayerLoading />
    <MediaPlayerControls>
      <MediaPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <MediaPlayerPlay />
        <MediaPlayerTime />
        <div class="ms-auto"><MediaPlayerFullscreen /></div>
      </div>
    </MediaPlayerControls>
  </MediaPlayer>
</template>

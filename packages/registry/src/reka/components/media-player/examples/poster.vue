<script setup lang="ts">
import type { MediaPlayerVideoProps } from "@sulaf/registry/reka/components/media-player";

const props = withDefaults(defineProps<MediaPlayerVideoProps>(), {
  src: "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4",
  poster:
    "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2",
  // A tiny image that shows at once, while the poster loads.
  placeholder:
    "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2&width=32",
  playsinline: true,
  preload: "none",
});
</script>

<template>
  <MediaPlayer class="max-w-2xl" label="Poster">
    <MediaPlayerVideo v-bind="props" />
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

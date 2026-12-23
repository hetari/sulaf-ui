<script setup lang="ts">
import type { VideoPlayerProps } from "@sulaf/registry/reka/components/video-player";

const props = withDefaults(defineProps<VideoPlayerProps>(), {
  src: "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4",
  poster:
    "https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2",
  muted: undefined,
  playsinline: true,
  remember: "video-player",
  hotkeys: true,
  variant: "default",
});
</script>

<template>
  <VideoPlayer v-bind="props" class="max-w-2xl" label="Demo video" />
</template>

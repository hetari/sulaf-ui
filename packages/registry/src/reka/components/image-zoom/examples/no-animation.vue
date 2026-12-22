<script setup lang="ts">
import { ImageZoom } from "@sulaf/registry/reka/components/image-zoom";
import type { ImageZoomProps } from "@sulaf/registry/reka/components/image-zoom";

// `open: undefined` stops Vue from turning an absent boolean into `false`.
const props = withDefaults(defineProps<ImageZoomProps>(), {
  open: undefined,
  defaultOpen: false,
  disableAnimation: true,
});
</script>

<template>
  <!-- `defaultOpen` is read at start only, so the key restarts the preview. -->
  <ImageZoom :key="String(props.defaultOpen)" v-bind="props" class="max-w-md">
    <img
      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&q=80"
      alt="Snowy peaks above the clouds"
      class="w-full rounded-lg"
    />
  </ImageZoom>
</template>

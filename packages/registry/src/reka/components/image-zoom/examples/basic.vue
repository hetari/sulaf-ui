<script setup lang="ts">
import { ImageZoom } from "@sulaf/registry/reka/components/image-zoom";
import type { ImageZoomProps } from "@sulaf/registry/reka/components/image-zoom";
import { reactiveOmit } from "@vueuse/core";

type Props = Omit<ImageZoomProps, "to"> & {
  /** Element the enlarged view is rendered in. */
  to?: "body" | "html";
  /** Address of the photo. */
  src?: string;
  /** Text that describes the photo. */
  alt?: string;
};

// `open: undefined` stops Vue from turning an absent boolean into `false`.
const props = withDefaults(defineProps<Props>(), {
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=2000&q=80",
  alt: "Mountain lake at sunset",
  open: undefined,
  defaultOpen: false,
  label: "Enlarged image",
  closeLabel: "Close",
  to: "body",
  contentClass: "",
});
const zoom = reactiveOmit(props, "src", "alt");
</script>

<template>
  <!-- `defaultOpen` is read at start only, so the key restarts the preview. -->
  <ImageZoom :key="String(props.defaultOpen)" v-bind="zoom" class="max-w-md">
    <img :src="props.src" :alt="props.alt" class="w-full rounded-lg" />
  </ImageZoom>
</template>

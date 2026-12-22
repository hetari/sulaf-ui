<script setup lang="ts">
import { ImageZoom } from "@sulaf/registry/reka/components/image-zoom";

const photo = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&q=80";
</script>

<template>
  <ImageZoom class="max-w-48">
    <img
      :src="photo"
      alt="Snowy peaks above the clouds"
      class="aspect-square w-full rounded-lg object-cover"
    />
  </ImageZoom>
</template>

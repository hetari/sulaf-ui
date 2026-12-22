<script setup lang="ts">
import type { Marquee3DProps } from "@sulaf/registry/reka/components/marquee-3d";
import { Marquee3D } from "@sulaf/registry/reka/components/marquee-3d";

const images = [
  "photo-1477959858617-67f85cf4f1df",
  "photo-1493246507139-91e8fad9978e",
  "photo-1506905925346-21bda4d32df4",
  "photo-1618221195710-dd6b41faaea6",
].flatMap((id) =>
  [0, -40, -80].map(
    (saturation) => `https://images.unsplash.com/${id}?w=400&h=300&fit=crop&sat=${saturation}&q=70`,
  ),
);

const props = withDefaults(defineProps<Omit<Marquee3DProps, "images">>(), {
  columns: 4,
  speed: 30,
  gap: 16,
  dim: 60,
  disableAnimation: true,
});
</script>

<template>
  <Marquee3D v-bind="props" :images="images" class="h-96 w-full rounded-xl">
    <div class="flex flex-col items-center gap-2 px-6 text-center">
      <p class="text-2xl font-semibold text-balance">Still images</p>
      <p class="max-w-sm text-sm text-balance">The grid keeps its angle, and nothing moves</p>
    </div>
  </Marquee3D>
</template>

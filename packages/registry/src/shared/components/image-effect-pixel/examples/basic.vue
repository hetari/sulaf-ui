<script setup lang="ts">
import { ImageEffectPixel } from "@sulaf/registry/shared/components/image-effect-pixel";
import type { ImageEffectPixelProps } from "@sulaf/registry/shared/components/image-effect-pixel";

const props = withDefaults(defineProps<Omit<ImageEffectPixelProps, "src" | "alt" | "class">>(), {
  blockSize: 64,
  steps: 6,
  duration: 900,
  threshold: 0.4,
  once: true,
  disableAnimation: false,
});
</script>

<template>
  <ImageEffectPixel
    v-bind="props"
    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=750&fit=crop&q=80"
    alt="Snowy mountain peaks above a sea of clouds"
    class="aspect-16/10 w-full max-w-xl"
  />
</template>

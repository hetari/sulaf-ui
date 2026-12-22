<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useIntersectionObserver, useIntervalFn, usePreferredReducedMotion } from "@vueuse/core";
import { computed, shallowRef, useTemplateRef, watch } from "vue";

import type { ImageEffectPixelEmits, ImageEffectPixelProps } from "./types";

// Other attributes, such as `srcset` or `loading`, are for the picture, not the frame.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ImageEffectPixelProps>(), {
  blockSize: 64,
  steps: 6,
  duration: 900,
  threshold: 0.4,
  once: true,
  disableAnimation: false,
});
const emit = defineEmits<ImageEffectPixelEmits>();

const root = useTemplateRef("root");
const image = useTemplateRef("image");
const canvas = useTemplateRef("canvas");

const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !props.disableAnimation && reducedMotion.value !== "reduce");

const step = shallowRef(0);
const visible = shallowRef(false);
const loaded = shallowRef(false);
const sharp = computed(() => !animated.value || step.value >= props.steps);

/** Draws the picture small. The browser stretches it back with no smoothing, which makes blocks. */
function draw() {
  const picture = image.value;
  const target = canvas.value;
  const context = target?.getContext("2d");
  if (!picture?.naturalWidth || !target || !context) return;
  // Each step shrinks the block by the same ratio, so the steps look even.
  const block = props.blockSize ** ((props.steps - step.value) / props.steps);
  // The scale that `object-cover` gives the picture, so both line up.
  const scale = Math.max(
    target.clientWidth / picture.naturalWidth,
    target.clientHeight / picture.naturalHeight,
  );
  target.width = Math.max(1, Math.round((picture.naturalWidth * scale) / block));
  target.height = Math.max(1, Math.round((picture.naturalHeight * scale) / block));
  context.drawImage(picture, 0, 0, target.width, target.height);
}

const { pause, resume } = useIntervalFn(
  () => {
    step.value += 1;
    if (!sharp.value) return draw();
    pause();
    emit("complete");
  },
  () => props.duration / props.steps,
  { immediate: false },
);

useIntersectionObserver(
  root,
  (entries) => {
    const entry = entries.at(-1);
    if (!entry) return;
    if (entry.intersectionRatio >= props.threshold) visible.value = true;
    else if (!entry.isIntersecting && !props.once) {
      visible.value = false;
      step.value = 0;
    }
  },
  { threshold: [0, props.threshold] },
);

// The canvas is in the page only while the picture is not sharp, so this also draws the first step.
watch(
  [canvas, loaded, visible, animated],
  () => {
    pause();
    if (sharp.value) return;
    draw();
    if (visible.value && loaded.value) resume();
  },
  { flush: "post" },
);

// A server-rendered picture can load before Vue listens for it.
watch(
  [image, () => props.src],
  () => {
    step.value = 0;
    loaded.value = Boolean(image.value?.complete && image.value.naturalWidth);
  },
  { flush: "post" },
);
</script>

<template>
  <div
    ref="root"
    data-slot="image-effect-pixel"
    :data-state="sharp ? 'sharp' : 'pixelated'"
    :class="cn('relative overflow-hidden rounded-xl bg-muted', props.class)"
  >
    <!-- Hidden under the canvas, not removed: it keeps the size and the `alt` text. -->
    <img
      ref="image"
      v-bind="$attrs"
      :src="src"
      :alt="alt"
      data-slot="image-effect-pixel-image"
      :class="cn('block size-full object-cover', !sharp && loaded && 'opacity-0')"
      @load="loaded = true"
    />
    <canvas
      v-if="!sharp"
      ref="canvas"
      aria-hidden="true"
      data-slot="image-effect-pixel-canvas"
      class="pointer-events-none absolute inset-0 size-full object-cover [image-rendering:pixelated] motion-reduce:hidden"
    />
  </div>
</template>

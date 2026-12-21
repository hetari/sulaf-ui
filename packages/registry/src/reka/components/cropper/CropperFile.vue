<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectCropperAnimation, injectCropperContext } from "./context";
import { GLIDE } from "./motion";
import type { CropperFileProps } from "./types";

const props = withDefaults(defineProps<CropperFileProps>(), { as: "img" });
const cropper = injectCropperContext();
const animated = injectCropperAnimation();

const style = computed(() => {
  if (!cropper.ready) return undefined;
  const { offset, angle, flip, imageSize, layoutSize } = cropper;
  return {
    width: `${layoutSize.width}px`,
    height: `${layoutSize.height}px`,
    left: "50%",
    top: "50%",
    transform: [
      "translate(-50%, -50%)",
      `translate(${offset.x}px, ${offset.y}px)`,
      // A flip turns the image over like a photo. The depth grows with the image, so that a
      // zoomed image never comes closer than the viewer.
      `perspective(${3 * Math.max(imageSize.width, imageSize.height)}px)`,
      `rotate(${angle}deg)`,
      `rotateX(${flip.vertical ? 180 : 0}deg)`,
      `rotateY(${flip.horizontal ? 180 : 0}deg)`,
      `scale(${imageSize.width / layoutSize.width})`,
    ].join(" "),
  };
});
</script>

<template>
  <Primitive
    :ref="cropper.setMedia"
    :as="props.as"
    :as-child="props.asChild"
    :src="props.src"
    data-slot="cropper-file"
    draggable="false"
    :class="
      cn(
        'pointer-events-none absolute max-w-none',
        !cropper.ready && 'inset-0 size-full object-contain',
        animated() && cropper.gliding && ['motion-safe:transition-transform', GLIDE],
        props.class,
      )
    "
    :style="style"
  >
    <slot />
  </Primitive>
</template>

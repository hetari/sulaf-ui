<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectCropperContext } from "./context";
import type { CropperFileProps } from "./types";

const props = withDefaults(defineProps<CropperFileProps>(), { as: "img" });
const cropper = injectCropperContext();

const style = computed(() => {
  if (!cropper.ready) return undefined;
  const { offset, rotation, flip, imageSize } = cropper;
  return {
    width: `${imageSize.width}px`,
    height: `${imageSize.height}px`,
    left: "50%",
    top: "50%",
    transform: [
      "translate(-50%, -50%)",
      `translate(${offset.x}px, ${offset.y}px)`,
      `rotate(${rotation}deg)`,
      `scale(${flip.horizontal ? -1 : 1}, ${flip.vertical ? -1 : 1})`,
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
        props.class,
      )
    "
    :style="style"
  >
    <slot />
  </Primitive>
</template>

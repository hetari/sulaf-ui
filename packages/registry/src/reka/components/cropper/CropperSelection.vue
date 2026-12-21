<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { injectCropperAnimation, injectCropperContext } from "./context";
import { GLIDE } from "./motion";
import type { CropperSelectionProps } from "./types";

const props = withDefaults(defineProps<CropperSelectionProps>(), { as: "div" });
const cropper = injectCropperContext();
const animated = injectCropperAnimation();
</script>

<template>
  <!--
    The wide ring dims everything around the crop area. A glide moves the real box, because a
    scale would stretch the border, the grid and the handles.
  -->
  <Primitive
    v-show="cropper.ready"
    :as="props.as"
    :as-child="props.asChild"
    data-slot="cropper-selection"
    role="group"
    aria-label="Crop area"
    :tabindex="cropper.settings.disabled ? undefined : 0"
    :class="
      cn(
        'absolute border border-primary ring-[100vmax] ring-background/70 outline-none focus-visible:border-ring',
        // The ring above is the dimming, so focus is an outline, drawn inside so it is not clipped.
        'focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ring/50 focus-visible:outline-solid',
        cropper.settings.cropShape === 'circle' && 'rounded-full',
        !cropper.settings.fixedCropArea && !cropper.settings.disabled && 'cursor-move',
        animated() && cropper.gliding && ['motion-safe:transition-[left,top,width,height]', GLIDE],
        props.class,
      )
    "
    :style="{
      left: `${cropper.crop.x}px`,
      top: `${cropper.crop.y}px`,
      width: `${cropper.crop.width}px`,
      height: `${cropper.crop.height}px`,
    }"
    @pointerdown.stop="cropper.onPointerDown($event, 'move')"
    @pointermove.stop="cropper.onPointerMove"
    @pointerup.stop="cropper.onPointerUp"
    @pointercancel.stop="cropper.onPointerUp"
    @keydown="cropper.onKeyDown"
  >
    <slot />
  </Primitive>
</template>

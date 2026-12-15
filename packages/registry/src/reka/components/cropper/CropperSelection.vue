<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { injectCropperContext } from "./context";
import type { CropperSelectionProps } from "./types";

const props = withDefaults(defineProps<CropperSelectionProps>(), { as: "div" });
const cropper = injectCropperContext();
</script>

<template>
  <!-- The wide ring dims everything around the crop area. -->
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
        cropper.settings.cropShape === 'circle' && 'rounded-full',
        !cropper.settings.fixedCropArea && !cropper.settings.disabled && 'cursor-move',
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

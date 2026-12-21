<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { provideCropperAnimation, provideCropperContext } from "./context";
import type { CropperRootProviderProps } from "./types";
import type { UseCropperReturn } from "./useCropper";

const props = withDefaults(defineProps<CropperRootProviderProps & { value: UseCropperReturn }>(), {
  as: "div",
});

// The value is read once. Use a `key` to swap it.
provideCropperContext(props.value);
provideCropperAnimation(() => !props.disableAnimation);
</script>

<template>
  <Primitive
    :ref="props.value.setViewport"
    :as="props.as"
    :as-child="props.asChild"
    data-slot="cropper"
    :data-disabled="props.value.settings.disabled ? '' : undefined"
    :data-dragging="props.value.dragging ? '' : undefined"
    :data-shape="props.value.settings.cropShape"
    :class="
      cn(
        'relative block aspect-video w-full touch-none overflow-hidden rounded-lg bg-muted select-none',
        'data-disabled:opacity-50',
        !props.value.settings.disabled && 'cursor-grab data-dragging:cursor-grabbing',
        props.class,
      )
    "
    @pointerdown="props.value.onPointerDown($event, 'pan')"
    @pointermove="props.value.onPointerMove"
    @pointerup="props.value.onPointerUp"
    @pointercancel="props.value.onPointerUp"
  >
    <slot :cropper="props.value" />
  </Primitive>
</template>

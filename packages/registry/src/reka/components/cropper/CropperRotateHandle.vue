<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectCropperContext } from "./context";
import type { CornerPosition, CropperRotateHandleProps } from "./types";

const props = withDefaults(defineProps<CropperRotateHandleProps>(), { as: "span" });
const cropper = injectCropperContext();

// Just outside each corner, with the cursor turned to face it.
const CORNERS: Record<CornerPosition, { class: string; turn: number }> = {
  "top-left": { class: "right-full bottom-full", turn: 0 }, // rtl-ok
  "top-right": { class: "bottom-full left-full", turn: 90 }, // rtl-ok
  "bottom-right": { class: "top-full left-full", turn: 180 }, // rtl-ok
  "bottom-left": { class: "top-full right-full", turn: 270 }, // rtl-ok
};

// A cursor image cannot use theme tokens, so it is black with a white edge.
const cursor = computed(() => {
  const arrow = "M5 17a12 12 0 0 1 12-12M5 17l-3-4m3 4 4-3M17 5l-4-3m4 3-3 4";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(${CORNERS[props.position].turn} 12 12)"><path d="${arrow}" stroke="white" stroke-width="4"/><path d="${arrow}" stroke="black" stroke-width="2"/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 12 12, grab`;
});

const STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

function onKeyDown(event: KeyboardEvent) {
  const step = STEPS[event.key];
  if (!step) return;
  event.preventDefault();
  cropper.rotateBy(step * (event.shiftKey ? 15 : 1));
}
</script>

<template>
  <Primitive
    v-if="cropper.ready && !cropper.settings.disabled"
    :as="props.as"
    :as-child="props.asChild"
    data-slot="cropper-rotate-handle"
    :data-position="props.position"
    role="slider"
    tabindex="0"
    :aria-label="`Rotate, ${props.position.replace('-', ' ')}`"
    aria-valuemin="0"
    aria-valuemax="360"
    :aria-valuenow="Math.round(cropper.rotation)"
    :class="
      cn(
        'absolute block size-8 rounded-full ring-ring/50 outline-none focus-visible:ring-3',
        CORNERS[props.position].class,
        props.class,
      )
    "
    :style="{ cursor }"
    @pointerdown.stop="cropper.onRotateStart"
    @pointermove.stop="cropper.onRotateMove"
    @pointerup.stop="cropper.onRotateEnd"
    @pointercancel.stop="cropper.onRotateEnd"
    @keydown="onKeyDown"
  >
    <slot />
  </Primitive>
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { SliderAreaRoot, SliderAreaThumb, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectCropperAnimation, injectCropperContext } from "./context";
import CropperRotateHandle from "./CropperRotateHandle.vue";
import { GLIDE } from "./motion";
import type { CornerPosition, CropperHandleProps, HandlePosition } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<CropperHandleProps>(), { rotatable: true });
const forwarded = useForwardProps(reactiveOmit(props, "class", "position", "rotatable"));
const cropper = injectCropperContext();
const animated = injectCropperAnimation();

const CURSORS: Record<HandlePosition, string> = {
  top: "cursor-ns-resize",
  bottom: "cursor-ns-resize",
  right: "cursor-ew-resize",
  left: "cursor-ew-resize",
  "top-right": "cursor-nesw-resize",
  "bottom-left": "cursor-nesw-resize",
  "top-left": "cursor-nwse-resize",
  "bottom-right": "cursor-nwse-resize",
};

const value = computed(() => {
  const point = cropper.handlePoint(props.position);
  return [[point.x, point.y]];
});

// The slider area covers the whole cropper, and the selection is its parent.
const area = computed(() => ({
  left: `${-cropper.crop.x - 1}px`,
  top: `${-cropper.crop.y - 1}px`,
  width: `${cropper.viewportSize.width}px`,
  height: `${cropper.viewportSize.height}px`,
}));

const corner = computed(() =>
  props.position.includes("-") ? (props.position as CornerPosition) : undefined,
);

// The area cancels the move of the selection, and the handle moves inside the area. Both need
// the glide, or the handles leave the corners.
const glide = computed(
  () => animated() && cropper.gliding && ["motion-safe:transition-[left,top]", GLIDE],
);

function update(values: number[][] | undefined) {
  const [x, y] = values?.[0] ?? [];
  if (x !== undefined && y !== undefined) cropper.resize(props.position, { x, y });
}
</script>

<template>
  <!-- Before the resize handle, so that the handle is on top where they overlap. -->
  <CropperRotateHandle v-if="props.rotatable && corner" :position="corner" />

  <!-- Crop positions are physical, so the slider area is always left to right. -->
  <SliderAreaRoot
    v-if="!cropper.settings.fixedCropArea && cropper.ready"
    :model-value="value"
    :max-x="cropper.viewportSize.width"
    :max-y="cropper.viewportSize.height"
    :step-x="cropper.settings.nudgeStep"
    :step-y="cropper.settings.nudgeStep"
    :disabled="cropper.settings.disabled"
    dir="ltr"
    :class="cn('pointer-events-none absolute', glide)"
    :style="area"
    @update:model-value="update"
  >
    <SliderAreaThumb
      v-bind="{ ...forwarded, ...$attrs }"
      data-slot="cropper-handle"
      :data-position="props.position"
      :aria-label="`Resize crop area, ${props.position.replace('-', ' ')}`"
      :class="
        cn(
          'pointer-events-auto block size-3 rounded-full border border-primary bg-background ring-ring/50 outline-none *:pointer-events-none after:absolute after:-inset-2 focus-visible:ring-3',
          CURSORS[props.position],
          glide,
          props.class,
        )
      "
    >
      <slot />
    </SliderAreaThumb>
  </SliderAreaRoot>
</template>

<script setup lang="ts">
import CropperRootProvider from "./CropperRootProvider.vue";
import type { CropperEmits, CropperProps } from "./types";
import { useCropper } from "./useCropper";

const props = withDefaults(defineProps<CropperProps>(), { as: "div" });
const emit = defineEmits<CropperEmits>();

const cropper = useCropper(props, {
  onUpdateCrop: (crop) => emit("update:crop", crop),
  onUpdateZoom: (zoom) => emit("update:zoom", zoom),
  onUpdateRotation: (rotation) => emit("update:rotation", rotation),
  onUpdateFlip: (flip) => emit("update:flip", flip),
  onCropComplete: (data) => emit("cropComplete", data),
});

defineExpose({ cropper });
</script>

<template>
  <CropperRootProvider
    :value="cropper"
    :as="props.as"
    :as-child="props.asChild"
    :disable-animation="props.disableAnimation"
    :class="props.class"
  >
    <slot :cropper="cropper" />
  </CropperRootProvider>
</template>

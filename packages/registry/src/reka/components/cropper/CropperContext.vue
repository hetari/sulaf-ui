<script setup lang="ts">
import { injectCropperContext } from "./context";

const cropper = injectCropperContext();
</script>

<template>
  <slot :cropper="cropper" />
</template>

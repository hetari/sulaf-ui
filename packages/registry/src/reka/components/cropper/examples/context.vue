<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { useTemplateRef } from "vue";

type Props = {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});

const root = useTemplateRef("root");
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <Cropper ref="root" class="max-w-lg">
      <CropperFile :src="props.src" alt="Mountain lake at sunset" crossorigin="anonymous" />
      <CropperSelection>
        <CropperGrid axis="horizontal" />
        <CropperGrid axis="vertical" />
        <CropperHandle
          v-for="position in [
            'top',
            'bottom',
            'right',
            'left',
            'top-right',
            'top-left',
            'bottom-right',
            'bottom-left',
          ] as const"
          :key="position"
          :position="position"
        />
      </CropperSelection>
      <CropperContext v-slot="{ cropper }">
        <div class="absolute inset-e-3 bottom-3 flex gap-2" @pointerdown.stop>
          <Button
            size="sm"
            variant="ghost"
            class="bg-background/75 backdrop-blur-md"
            aria-label="Zoom out"
            @click="cropper.zoomBy(-0.25)"
            >-</Button
          >
          <Button
            size="sm"
            variant="ghost"
            class="bg-background/75 backdrop-blur-md"
            aria-label="Zoom in"
            @click="cropper.zoomBy(0.25)"
            >+</Button
          >
          <Button
            size="sm"
            variant="ghost"
            class="bg-background/75 backdrop-blur-md"
            @click="cropper.rotateBy(90)"
            >Rotate</Button
          >
        </div>
      </CropperContext>
    </Cropper>
    <Button size="sm" @click="root?.cropper.save()">Save crop</Button>
  </div>
</template>

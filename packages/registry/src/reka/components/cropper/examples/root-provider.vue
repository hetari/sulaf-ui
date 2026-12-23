<script setup lang="ts">
import { useCropper } from "@sulaf/registry/reka/components/cropper";
import { Button } from "@sulaf/ui/components/ui/button";

type Props = {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});

const cropper = useCropper({ aspectRatio: 4 / 3 });
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <div class="flex w-full max-w-lg flex-col items-center gap-3">
      <CropperRootProvider :value="cropper">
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
      </CropperRootProvider>
      <div class="flex gap-2">
        <Button size="sm" variant="outline" @click="cropper.rotateBy(90)">Rotate</Button>
        <Button size="sm" variant="outline" @click="cropper.flipHorizontally()">Flip</Button>
        <Button size="sm" variant="outline" @click="cropper.reset()">Reset</Button>
      </div>
      <p class="text-xs text-muted-foreground tabular-nums">
        {{ Math.round(cropper.cropData.width) }} × {{ Math.round(cropper.cropData.height) }} px
      </p>
    </div>
    <Button size="sm" @click="cropper.save()">Save crop</Button>
  </div>
</template>

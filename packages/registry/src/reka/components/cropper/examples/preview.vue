<script setup lang="ts">
import { useCropper } from "@sulaf/registry/reka/components/cropper";
import { Button } from "@sulaf/ui/components/ui/button";
import { useObjectUrl } from "@vueuse/core";
import { shallowRef } from "vue";

type Props = {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});

const result = shallowRef<Blob>();
const url = useObjectUrl(result);
const cropper = useCropper();

async function crop() {
  result.value = (await cropper.getCroppedImage()) ?? undefined;
}
</script>

<template>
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
      <Button size="sm" variant="outline" @click="crop">Crop image</Button>
      <Button size="sm" @click="cropper.save()">Save crop</Button>
    </div>
    <img v-if="url" :src="url" alt="Cropped result" class="max-h-48 rounded-xl bg-muted" />
  </div>
</template>

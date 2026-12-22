<script setup lang="ts">
import type { CropperProps } from "@sulaf/registry/reka/components/cropper";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useTemplateRef } from "vue";

type Props = CropperProps & {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  initialCrop: () => ({ x: 120, y: 60, width: 200, height: 140 }),
  disabled: false,
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});
const options = reactiveOmit(props, "src");

const root = useTemplateRef("root");
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <!-- The key restarts the preview when a start value changes. -->
    <Cropper ref="root" :key="JSON.stringify(options)" v-bind="options" class="max-w-lg">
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
    </Cropper>
    <Button size="sm" @click="root?.cropper.save()">Save crop</Button>
  </div>
</template>

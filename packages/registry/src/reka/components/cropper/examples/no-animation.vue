<script setup lang="ts">
import type { CropperProps, Flip } from "@sulaf/registry/reka/components/cropper";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { ref, useTemplateRef } from "vue";

type Props = CropperProps & {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  disableAnimation: true,
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});
const options = reactiveOmit(props, "src", "flip");

const flip = ref<Flip>(props.flip ?? { horizontal: false, vertical: false });

const root = useTemplateRef("root");
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <div class="flex w-full max-w-lg flex-col items-center gap-3">
      <Cropper ref="root" v-bind="options" v-model:flip="flip">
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
      <div class="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          :aria-pressed="flip.horizontal"
          @click="flip = { ...flip, horizontal: !flip.horizontal }"
        >
          Flip horizontally
        </Button>
        <Button
          variant="outline"
          size="sm"
          :aria-pressed="flip.vertical"
          @click="flip = { ...flip, vertical: !flip.vertical }"
        >
          Flip vertically
        </Button>
      </div>
    </div>
    <Button size="sm" @click="root?.cropper.save()">Save crop</Button>
  </div>
</template>

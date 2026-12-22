<script setup lang="ts">
import type { CropperProps } from "@sulaf/registry/reka/components/cropper";
import { Button } from "@sulaf/ui/components/ui/button";
import { Slider } from "@sulaf/ui/components/ui/slider";
import { reactiveOmit } from "@vueuse/core";
import { onMounted, ref, useTemplateRef } from "vue";

type Props = CropperProps & {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});

const options = reactiveOmit(props, "src", "rotation");
const rotation = ref(props.rotation ?? 0);

const root = useTemplateRef("root");

// `Slider` does not pass attributes to its thumb, which is the control that needs the name.
const controls = useTemplateRef("controls");
onMounted(() => {
  controls.value?.querySelector("[role=slider]")?.setAttribute("aria-label", "Rotation");
});
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <div class="flex w-full max-w-lg flex-col gap-3">
      <Cropper ref="root" v-bind="options" v-model:rotation="rotation">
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
      <div ref="controls" class="flex items-center gap-3">
        <Button variant="outline" size="sm" @click="rotation = (rotation + 270) % 360">-90°</Button>
        <Slider :model-value="[rotation]" :max="360" @update:model-value="rotation = $event![0]!" />
        <Button variant="outline" size="sm" @click="rotation = (rotation + 90) % 360">+90°</Button>
      </div>
    </div>
    <Button size="sm" @click="root?.cropper.save()">Save crop</Button>
  </div>
</template>

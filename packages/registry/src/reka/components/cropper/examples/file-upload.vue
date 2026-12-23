<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { Input } from "@sulaf/ui/components/ui/input";
import { useObjectUrl } from "@vueuse/core";
import { shallowRef, useTemplateRef } from "vue";

type Props = {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});

const file = shallowRef<File>();
const url = useObjectUrl(file);

function pick(event: Event) {
  file.value = (event.target as HTMLInputElement).files?.[0];
}

const root = useTemplateRef("root");
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <div class="flex w-full max-w-lg flex-col gap-3">
      <Input type="file" accept="image/*" aria-label="Image to crop" @change="pick" />
      <Cropper ref="root">
        <CropperFile :src="url ?? props.src" alt="Your image" crossorigin="anonymous" />
        <CropperSelection>
          <CropperHandle
            v-for="position in ['top-right', 'top-left', 'bottom-right', 'bottom-left'] as const"
            :key="position"
            :position="position"
          />
        </CropperSelection>
      </Cropper>
    </div>
    <Button size="sm" @click="root?.cropper.save()">Save crop</Button>
  </div>
</template>

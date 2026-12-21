<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { useTemplateRef } from "vue";

type Props = {
  /** Video to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
});

const root = useTemplateRef("root");
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <Cropper ref="root" class="max-w-lg">
      <CropperFile
        as="video"
        :src="props.src"
        crossorigin="anonymous"
        autoplay
        loop
        muted
        playsinline
      />
      <CropperSelection>
        <CropperHandle
          v-for="position in ['top-right', 'top-left', 'bottom-right', 'bottom-left'] as const"
          :key="position"
          :position="position"
        />
      </CropperSelection>
    </Cropper>
    <!-- `disabled` would drop focus. `save` already ignores a second click. -->
    <Button
      size="sm"
      :aria-disabled="root?.cropper.saving"
      class="aria-disabled:opacity-50"
      @click="root?.cropper.save()"
    >
      {{ root?.cropper.saving ? "Saving…" : "Save" }}
    </Button>
  </div>
</template>

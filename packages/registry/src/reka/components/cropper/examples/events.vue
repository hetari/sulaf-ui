<script setup lang="ts">
import type { CropData, Rect } from "@sulaf/registry/reka/components/cropper";
import { Button } from "@sulaf/ui/components/ui/button";
import { ref, useTemplateRef } from "vue";

type Props = {
  /** Image to crop. */
  src?: string;
};

const props = withDefaults(defineProps<Props>(), {
  src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=80",
});

const area = ref<Rect>();
const zoom = ref(1);
const data = ref<CropData>();

const root = useTemplateRef("root");
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <div class="flex w-full max-w-lg flex-col gap-3">
      <Cropper
        ref="root"
        @update:crop="area = $event"
        @update:zoom="zoom = $event"
        @crop-complete="data = $event"
      >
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
      <dl class="grid grid-cols-[auto_1fr] gap-x-3 text-xs text-muted-foreground tabular-nums">
        <dt>update:crop</dt>
        <dd>{{ area ? `${Math.round(area.width)} × ${Math.round(area.height)}` : "-" }}</dd>
        <dt>update:zoom</dt>
        <dd>{{ zoom.toFixed(2) }}</dd>
        <dt>cropComplete</dt>
        <dd>
          {{
            data
              ? `x ${Math.round(data.x)}, y ${Math.round(data.y)}, ${Math.round(data.width)} × ${Math.round(data.height)}`
              : "-"
          }}
        </dd>
      </dl>
    </div>
    <Button size="sm" @click="root?.cropper.save()">Save crop</Button>
  </div>
</template>

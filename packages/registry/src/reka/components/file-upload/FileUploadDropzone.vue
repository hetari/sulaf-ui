<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useDropZone, useEventListener } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";

import { injectFileUploadContext } from "./context";
import type { FileUploadPartProps } from "./types";

const props = defineProps<FileUploadPartProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { add, addSaved, dragged, open, disabled, disableAnimation, rejections } =
  injectFileUploadContext();
const { forwardRef, currentElement } = useForwardExpose();

const { isOverDropZone } = useDropZone(currentElement, {
  onDrop: (files) => {
    if (!dragged.value) return add(files ?? []);
    addSaved(dragged.value);
    dragged.value = null;
  },
});

useEventListener(currentElement, "paste", (event: ClipboardEvent) => {
  const files = Array.from(event.clipboardData?.files ?? []);
  if (!files.length) return;
  event.preventDefault();
  add(files);
});

// The pointer can click anywhere. The keyboard uses `FileUploadTrigger`.
function onClick(event: MouseEvent) {
  if (!(event.target as Element).closest("button, a, input, label")) open();
}
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="file-upload-dropzone"
    :data-dragging="isOverDropZone && !disabled ? '' : undefined"
    :data-invalid="rejections.length ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'group/dropzone relative flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-transparent bg-muted/60 px-6 py-10 text-center',
        // An icon placed straight in the zone gets a small tile.
        '[&>svg]:mb-2 [&>svg]:size-11 [&>svg]:rounded-xl [&>svg]:bg-background [&>svg]:p-3 [&>svg]:text-muted-foreground [&>svg]:shadow-xs dark:[&>svg]:bg-accent',
        'hover:bg-muted data-dragging:border-ring data-dragging:bg-muted data-dragging:shadow-lg data-invalid:border-destructive data-disabled:pointer-events-none data-disabled:opacity-50',
        'motion-safe:transition-[background-color,border-color,box-shadow,scale] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
        // The card lifts and its icon rises while a file is over it.
        !disableAnimation &&
          'motion-safe:data-dragging:scale-[1.02] [&>svg]:motion-safe:transition-[translate] [&>svg]:motion-safe:duration-200 motion-safe:data-dragging:[&>svg]:-translate-y-1',
        props.class,
      )
    "
    @click="onClick"
  >
    <slot :is-dragging="isOverDropZone" />
  </Primitive>
</template>

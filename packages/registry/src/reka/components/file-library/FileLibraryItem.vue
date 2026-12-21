<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { useObjectUrl, useTimeoutFn } from "@vueuse/core";
import { shallowRef } from "vue";

import { FileUploadFileIcon, formatBytes } from "../file-upload";
import type { FileLibraryEntry } from "./types";

const props = defineProps<{ entry: FileLibraryEntry; added?: boolean; disabled?: boolean }>();
const emit = defineEmits<{
  add: [];
  forget: [];
  dragstart: [event: DragEvent];
  dragend: [];
}>();

const url = useObjectUrl(() =>
  props.entry.file.type.startsWith("image/") ? props.entry.file : undefined,
);
// The browser takes the drag image after `dragstart`, so dim the chip one tick later.
const dragging = shallowRef(false);
const dim = useTimeoutFn(() => (dragging.value = true), 0, { immediate: false });
function onDragStart(event: DragEvent) {
  dim.start();
  emit("dragstart", event);
}
function onDragEnd() {
  dim.stop();
  dragging.value = false;
  emit("dragend");
}
</script>

<template>
  <li
    data-slot="file-library-item"
    :data-dragging="dragging ? '' : undefined"
    class="relative max-w-full"
  >
    <Button
      type="button"
      variant="ghost"
      :draggable="!disabled && !added"
      :disabled="disabled"
      :aria-disabled="added || undefined"
      :aria-label="
        added
          ? `${entry.file.name}, ${formatBytes(entry.file.size)}, added`
          : `Add ${entry.file.name}, ${formatBytes(entry.file.size)}`
      "
      :title="entry.file.name"
      class="max-w-full cursor-grab rounded-full select-none [-webkit-touch-callout:none] bg-muted/60 ps-3 pe-9 in-data-dragging:opacity-40 hover:bg-muted active:cursor-grabbing has-[>svg]:ps-3 has-[>svg]:pe-9 motion-reduce:transition-none dark:hover:bg-muted aria-disabled:cursor-default aria-disabled:opacity-50 aria-disabled:hover:bg-muted/60 aria-disabled:active:cursor-default dark:aria-disabled:hover:bg-muted/60"
      @click="!added && emit('add')"
      @dragstart="onDragStart"
      @dragend="onDragEnd"
    >
      <img
        v-if="url"
        :src="url"
        alt=""
        draggable="false"
        class="pointer-events-none size-5 shrink-0 rounded-sm object-cover"
      />
      <FileUploadFileIcon v-else :file="entry.file" class="text-muted-foreground" />
      <span class="max-w-48 truncate">{{ entry.file.name }}</span>
      <span class="text-xs font-normal text-muted-foreground">
        {{ formatBytes(entry.file.size) }}
      </span>
      <span v-if="$slots.badge" aria-hidden="true" class="text-primary [&>svg]:size-3.5">
        <slot name="badge" />
      </span>
    </Button>
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      data-slot="file-library-delete"
      class="absolute inset-y-0 inset-e-1.5 my-auto rounded-full text-muted-foreground"
      :disabled="disabled"
      :aria-label="`Delete ${entry.file.name} from saved files`"
      @click="emit('forget')"
    >
      <XIcon />
    </Button>
  </li>
</template>

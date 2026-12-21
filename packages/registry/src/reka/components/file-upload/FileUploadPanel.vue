<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useResizeObserver } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { shallowRef, useTemplateRef } from "vue";

import { injectFileUploadContext } from "./context";
import FileUploadClear from "./FileUploadClear.vue";
import { setInert } from "./motion";
import type { FileUploadPartProps } from "./types";

const props = defineProps<FileUploadPartProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
defineSlots<{
  /** The list. */
  default?: (props: { files: File[] }) => unknown;
  /** Replaces the file count and clear button. */
  header?: (props: { files: File[] }) => unknown;
}>();

const { files, animated } = injectFileUploadContext();

// CSS cannot ease to `auto`, so measure the content. Until then the height stays `auto`.
const content = useTemplateRef<HTMLElement>("content");
const height = shallowRef<number>();
useResizeObserver(content, ([entry]) => {
  height.value = entry?.borderBoxSize[0]?.blockSize;
});
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="file-upload-panel"
    :style="animated && height !== undefined ? { height: `${height}px` } : undefined"
    :class="
      cn(
        'overflow-hidden',
        animated && 'transition-[height] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)]',
        props.class,
      )
    "
  >
    <div ref="content" class="relative">
      <Transition
        :css="animated"
        enter-from-class="opacity-0"
        enter-active-class="transition-opacity duration-200"
        leave-active-class="absolute inset-x-0 top-0 transition-opacity duration-150"
        leave-to-class="opacity-0"
        @before-leave="setInert"
      >
        <div v-if="files.length" class="flex flex-col gap-1 p-2">
          <slot name="header" :files="files">
            <div class="flex items-center justify-between gap-2 ps-2">
              <span class="text-sm text-muted-foreground">
                {{ files.length }} {{ files.length === 1 ? "file" : "files" }}
              </span>
              <FileUploadClear>Clear all</FileUploadClear>
            </div>
          </slot>
          <slot :files="files" />
        </div>
      </Transition>
    </div>
  </Primitive>
</template>

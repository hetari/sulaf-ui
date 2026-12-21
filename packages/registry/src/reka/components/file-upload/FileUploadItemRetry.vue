<script setup lang="ts">
import { RotateCwIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";
import { nextTick } from "vue";

import { injectFileUploadContext, injectFileUploadItemContext } from "./context";
import type { FileUploadButtonProps } from "./types";

const props = withDefaults(defineProps<FileUploadButtonProps>(), {
  variant: "ghost",
  size: "icon-sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const { retry, disabled: rootDisabled } = injectFileUploadContext();
const { file, state } = injectFileUploadItemContext();

// The button goes away when the upload starts again, so move the focus to the row's delete button.
async function onClick(event: MouseEvent) {
  const button = event.currentTarget as HTMLElement;
  const row = button.closest("[data-slot=file-upload-item]");
  const focused = document.activeElement === button;

  retry(file.value);
  await nextTick();
  if (focused && !button.isConnected) {
    row?.querySelector<HTMLElement>("[data-slot=file-upload-item-delete]")?.focus();
  }
}
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="file-upload-item-retry"
    :disabled="disabled || rootDisabled"
    :class="props.class"
    v-if="state.status === 'error'"
    :aria-label="`Retry ${file.name}`"
    @click="onClick"
  >
    <slot><RotateCwIcon /></slot>
  </Button>
</template>

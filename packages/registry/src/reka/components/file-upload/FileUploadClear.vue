<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";
import { nextTick } from "vue";

import { injectFileUploadContext } from "./context";
import type { FileUploadButtonProps } from "./types";

const props = withDefaults(defineProps<FileUploadButtonProps>(), {
  variant: "ghost",
  size: "sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const { files, clear, disabled: rootDisabled } = injectFileUploadContext();

// The button goes away with the focus on it, so move the focus to the trigger.
async function onClick(event: MouseEvent) {
  const root = (event.currentTarget as HTMLElement).closest("[data-slot=file-upload]");

  clear();
  await nextTick();
  root?.querySelector<HTMLElement>("[data-slot=file-upload-trigger]")?.focus();
}
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="file-upload-clear"
    :disabled="disabled || rootDisabled"
    :class="props.class"
    v-if="files.length"
    @click="onClick"
  >
    <slot>Clear</slot>
  </Button>
</template>

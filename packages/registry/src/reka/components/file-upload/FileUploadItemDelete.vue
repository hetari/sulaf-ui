<script setup lang="ts">
import { XIcon } from "@lucide/vue";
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

const { remove, disabled: rootDisabled } = injectFileUploadContext();
const { file } = injectFileUploadItemContext();

// The row goes away with the focus on it, so move the focus to the next control.
async function onClick(event: MouseEvent) {
  const button = event.currentTarget as HTMLElement;
  const root = button.closest("[data-slot=file-upload]");
  // Rows that are leaving, on their own or with the panel, are inert.
  const buttons = () =>
    Array.from(
      root?.querySelectorAll<HTMLElement>("[data-slot=file-upload-item-delete]") ?? [],
    ).filter((element) => !element.closest("[inert]"));
  const index = buttons().indexOf(button);

  remove(file.value);
  await nextTick();

  const rest = buttons().filter((other) => other !== button);
  const next =
    rest[Math.min(index, rest.length - 1)] ??
    root?.querySelector<HTMLElement>("[data-slot=file-upload-trigger]");
  next?.focus();
}
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="file-upload-item-delete"
    :disabled="disabled || rootDisabled"
    :class="props.class"
    :aria-label="`Remove ${file.name}`"
    @click="onClick"
  >
    <slot><XIcon /></slot>
  </Button>
</template>

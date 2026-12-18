<script setup lang="ts">
import { RotateCwIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { injectFileUploadContext, injectFileUploadItemContext } from "./context";
import type { FileUploadButtonProps } from "./types";

const props = withDefaults(defineProps<FileUploadButtonProps>(), {
  variant: "ghost",
  size: "icon-sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const { retry, disabled: rootDisabled } = injectFileUploadContext();
const { file, state } = injectFileUploadItemContext();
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
    @click="retry(file)"
  >
    <slot><RotateCwIcon /></slot>
  </Button>
</template>

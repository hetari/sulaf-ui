<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { injectFileUploadContext } from "./context";
import type { FileUploadButtonProps } from "./types";

const props = withDefaults(defineProps<FileUploadButtonProps>(), {
  variant: "outline",
  size: "sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const { open, disabled: rootDisabled } = injectFileUploadContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="file-upload-trigger"
    :disabled="disabled || rootDisabled"
    :class="props.class"
    @click="open"
  >
    <slot />
  </Button>
</template>

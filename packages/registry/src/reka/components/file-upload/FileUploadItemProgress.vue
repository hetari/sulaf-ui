<script setup lang="ts">
import { Progress } from "@sulaf/ui/components/ui/progress";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { ProgressRootProps } from "reka-ui";
import { useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { injectFileUploadContext, injectFileUploadItemContext } from "./context";

const props = defineProps<
  Omit<ProgressRootProps, "modelValue" | "max"> & { class?: HTMLAttributes["class"] }
>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { disableAnimation } = injectFileUploadContext();
const { file, state } = injectFileUploadItemContext();
</script>

<template>
  <Progress
    v-if="state.status === 'uploading'"
    :aria-label="`Upload of ${file.name}`"
    v-bind="forwarded"
    :model-value="state.progress"
    data-slot="file-upload-item-progress"
    :class="
      cn(
        'col-span-2 my-1 h-1 bg-foreground/10 rtl:rotate-180',
        disableAnimation
          ? '**:data-[slot=progress-indicator]:transition-none'
          : '**:data-[slot=progress-indicator]:motion-reduce:transition-none',
        props.class,
      )
    "
  />
</template>

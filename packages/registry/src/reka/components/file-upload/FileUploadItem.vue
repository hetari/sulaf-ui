<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed, toRef } from "vue";

import { injectFileUploadContext, provideFileUploadItemContext } from "./context";
import type { FileUploadItemProps, FileUploadState } from "./types";

const props = withDefaults(defineProps<FileUploadItemProps>(), { as: "li" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "file"));

const { states } = injectFileUploadContext();
const state = computed<FileUploadState>(
  () => states.get(props.file) ?? { status: "idle", progress: 0 },
);

provideFileUploadItemContext({ file: toRef(props, "file"), state });
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="file-upload-item"
    :data-status="state.status"
    :class="
      cn(
        'flex items-center gap-3 rounded-xl p-2 data-[status=error]:bg-destructive/10',
        props.class,
      )
    "
  >
    <slot :file="file" :state="state" />
  </Primitive>
</template>

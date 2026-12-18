<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useObjectUrl } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectFileUploadItemContext } from "./context";
import FileUploadFileIcon from "./FileUploadFileIcon.vue";
import type { FileUploadPartProps } from "./types";

const props = defineProps<FileUploadPartProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { file } = injectFileUploadItemContext();

const url = useObjectUrl(() => (file.value.type.startsWith("image/") ? file.value : undefined));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="file-upload-item-preview"
    :class="
      cn(
        'flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground [&>svg]:size-5',
        props.class,
      )
    "
  >
    <slot :file="file" :url="url">
      <img v-if="url" :src="url" alt="" class="size-full rounded-[inherit] object-cover" />
      <FileUploadFileIcon v-else :file="file" />
    </slot>
  </Primitive>
</template>

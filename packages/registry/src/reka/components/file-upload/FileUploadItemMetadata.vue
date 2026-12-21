<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { injectFileUploadContext, injectFileUploadItemContext } from "./context";
import { formatBytes } from "./files";
import type { FileUploadPartProps } from "./types";

const props = defineProps<FileUploadPartProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const { disableAnimation } = injectFileUploadContext();
const { file, state } = injectFileUploadItemContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="file-upload-item-metadata"
    :class="cn('flex min-w-0 flex-1 flex-col gap-0.5 text-start', props.class)"
  >
    <template v-if="$slots.default">
      <slot :file="file" :state="state" />
      <slot name="progress" />
    </template>
    <div v-else class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3">
      <span class="truncate text-sm font-medium" :title="file.name">{{ file.name }}</span>
      <span v-if="state.status === 'uploading'" class="text-xs text-muted-foreground tabular-nums">
        {{ Math.round(state.progress) }}%
      </span>
      <span
        v-else-if="state.status === 'success'"
        data-slot="file-upload-item-done"
        :class="
          cn(
            'row-span-2 flex items-center gap-1 text-xs text-success',
            !disableAnimation &&
              'motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0',
          )
        "
      >
        <CheckIcon aria-hidden="true" class="size-3.5" />
        Uploaded
      </span>
      <slot name="progress" />
      <span v-if="state.status === 'error'" role="alert" class="truncate text-xs text-destructive">
        {{ state.error }}
      </span>
      <span v-else class="text-xs text-muted-foreground tabular-nums">
        <template v-if="state.status === 'uploading'">
          {{ formatBytes((file.size * state.progress) / 100) }} of
        </template>
        {{ formatBytes(file.size) }}
      </span>
    </div>
  </Primitive>
</template>

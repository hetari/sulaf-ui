<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { EditablePreview, useForwardProps } from "reka-ui";

import type { EditablePreviewProps } from "./types";

const props = defineProps<EditablePreviewProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <EditablePreview
    v-bind="forwarded"
    data-slot="editable-preview"
    :class="
      cn(
        'flex h-9 w-full min-w-0 cursor-text items-center rounded-md border border-transparent px-3 py-1 text-base motion-safe:transition-colors hover:bg-accent/50 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3 focus-visible:outline-none md:text-sm',
        'in-data-[disabled]:cursor-not-allowed in-data-[disabled]:opacity-50 in-data-[readonly]:cursor-default',
        'in-data-[disabled]:hover:bg-transparent in-data-[readonly]:hover:bg-transparent',
        'in-data-[empty]:text-muted-foreground',
        props.class,
      )
    "
  >
    <slot />
  </EditablePreview>
</template>

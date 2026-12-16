<script setup lang="ts">
import { DragOverlay } from "@dnd-kit/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import type { SortableOverlayProps } from "./types";

const props = defineProps<SortableOverlayProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <DragOverlay
    v-bind="forwarded"
    data-slot="sortable-overlay"
    :class="cn('cursor-grabbing', props.class)"
  >
    <template #default="{ source }">
      <slot :value="source?.id" />
    </template>
  </DragOverlay>
</template>

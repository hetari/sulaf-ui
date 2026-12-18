<script setup lang="ts">
import { DragOverlay } from "@dnd-kit/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { injectSortableContext } from "./context";
import type { SortableOverlayProps } from "./types";

const props = defineProps<SortableOverlayProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const { animated, disableAnimation } = injectSortableContext();

// The copy scales, not the overlay: dnd-kit measures and moves the overlay itself.
const lift = [
  "motion-safe:*:transition-[scale] motion-safe:*:duration-200 motion-safe:*:ease-[cubic-bezier(0.16,1,0.3,1)]",
  "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:scale-[1.02]",
  "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:starting:scale-100",
];
</script>

<template>
  <DragOverlay
    v-bind="forwarded"
    :drop-animation="animated ? props.dropAnimation : { duration: 0 }"
    data-slot="sortable-overlay"
    :class="cn('cursor-grabbing', !disableAnimation && lift, props.class)"
  >
    <template #default="{ source }">
      <slot :value="source?.id" />
    </template>
  </DragOverlay>
</template>

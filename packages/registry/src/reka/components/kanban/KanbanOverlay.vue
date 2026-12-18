<script setup lang="ts">
import { DragOverlay } from "@dnd-kit/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { injectKanbanContext } from "./context";
import type { KanbanDragType, KanbanOverlayProps } from "./types";

const props = defineProps<KanbanOverlayProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const { animated, disableAnimation } = injectKanbanContext();

// The copy lifts and tilts like a card in a hand, not the overlay: dnd-kit measures and moves
// the overlay itself.
const lift = [
  "motion-safe:*:transition-[scale,rotate] motion-safe:*:duration-200 motion-safe:*:ease-[cubic-bezier(0.16,1,0.3,1)]",
  "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:scale-[1.02]",
  "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:rotate-2",
  "motion-safe:rtl:data-dnd-dragging:not-data-dnd-dropping:*:-rotate-2",
  "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:starting:scale-100",
  "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:starting:rotate-0",
];
</script>

<template>
  <DragOverlay
    v-bind="forwarded"
    :drop-animation="animated ? props.dropAnimation : { duration: 0 }"
    data-slot="kanban-overlay"
    :class="cn('cursor-grabbing', !disableAnimation && lift, props.class)"
  >
    <template #default="{ source }">
      <slot :value="source?.id" :type="source?.type as KanbanDragType | undefined" />
    </template>
  </DragOverlay>
</template>

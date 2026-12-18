<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnScopeDispose, watchImmediate } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectKanbanColumnContext } from "./context";
import type { KanbanColumnHandleProps } from "./types";

const props = withDefaults(defineProps<KanbanColumnHandleProps>(), {
  as: "button",
  disabled: undefined,
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const column = injectKanbanColumnContext();
const { forwardRef, currentElement } = useForwardExpose();

const disabled = computed(() => props.disabled ?? column.disabled.value);

watchImmediate(currentElement, (element) => {
  column.handleElement.value = element ?? null;
});
tryOnScopeDispose(() => {
  column.handleElement.value = null;
});
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    :type="as === 'button' ? 'button' : undefined"
    aria-label="Drag to move the column"
    data-slot="kanban-column-handle"
    :data-dragging="column.isDragging.value ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :disabled="disabled"
    :class="
      cn(
        'focus-visible:ring-ring/50 inline-flex shrink-0 cursor-grab touch-none items-center justify-center rounded-sm outline-none select-none focus-visible:ring-[3px] data-dragging:cursor-grabbing disabled:pointer-events-none disabled:opacity-50',
        'pointer-coarse:min-h-11 pointer-coarse:min-w-11',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

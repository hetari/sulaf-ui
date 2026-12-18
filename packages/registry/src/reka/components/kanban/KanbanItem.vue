<script setup lang="ts">
import { useSortable } from "@dnd-kit/vue/sortable";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import {
  injectKanbanColumnContext,
  injectKanbanContext,
  provideKanbanItemContext,
} from "./context";
import { MOVE } from "./motion";
import type { KanbanItemProps } from "./types";

const props = withDefaults(defineProps<KanbanItemProps>(), { as: "div", disabled: false });
const forwarded = useForwardProps(reactiveOmit(props, "class", "value", "disabled"));

const { ids, animated, disableAnimation } = injectKanbanContext();
const column = injectKanbanColumnContext();
const { forwardRef, currentElement } = useForwardExpose();

const handleElement = shallowRef<HTMLElement | null>(null);

const { isDragging } = useSortable({
  id: () => props.value,
  index: computed(() => ids.value[column.value.value]?.indexOf(props.value) ?? -1),
  group: column.value,
  type: "item",
  accept: "item",
  element: currentElement,
  handle: () => handleElement.value ?? undefined,
  disabled: () => props.disabled,
  transition: () => (animated.value ? MOVE : null),
});

provideKanbanItemContext({ isDragging, disabled: toRef(props, "disabled"), handleElement });
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="kanban-item"
    :data-dragging="isDragging ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'data-dragging:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50',
        // dnd-kit sets `data-dnd-dragging` on the item only when no overlay moves in its place.
        'data-dragging:data-dnd-dragging:opacity-100 data-dragging:data-dnd-dragging:shadow-lg',
        !disableAnimation &&
          'motion-safe:transition-[opacity,box-shadow] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
        !handleElement &&
          'focus-visible:ring-ring/50 cursor-grab touch-manipulation outline-none select-none focus-visible:ring-[3px] data-dragging:cursor-grabbing',
        props.class,
      )
    "
  >
    <slot :is-dragging="isDragging" />
  </Primitive>
</template>

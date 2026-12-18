<script setup lang="ts">
import { CollisionPriority } from "@dnd-kit/abstract";
import { useSortable } from "@dnd-kit/vue/sortable";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import { injectKanbanContext, provideKanbanColumnContext } from "./context";
import { MOVE } from "./motion";
import type { KanbanColumnProps } from "./types";

const props = withDefaults(defineProps<KanbanColumnProps>(), { as: "div", disabled: false });
const forwarded = useForwardProps(reactiveOmit(props, "class", "value", "disabled"));

const { columns, ids, activeId, columnLabel, animated, disableAnimation } = injectKanbanContext();
const { forwardRef, currentElement } = useForwardExpose();

const handleElement = shallowRef<HTMLElement | null>(null);
// A column is dragged only by its handle. Without one, dnd-kit gets an element that is not on
// the page, so it does not make the whole column a button around its cards.
const noHandle = typeof document === "undefined" ? undefined : document.createElement("span");

const { isDragging } = useSortable({
  id: () => props.value,
  index: computed(() => columns.value.indexOf(props.value)),
  type: "column",
  accept: ["column", "item"],
  // Cards win over the column that holds them.
  collisionPriority: CollisionPriority.Low,
  element: currentElement,
  handle: () => handleElement.value ?? noHandle,
  disabled: () => ({ draggable: props.disabled, droppable: false }),
  transition: () => (animated.value ? MOVE : null),
});

const isOver = computed(
  () => activeId.value !== undefined && Boolean(ids.value[props.value]?.includes(activeId.value)),
);

provideKanbanColumnContext({
  value: toRef(props, "value"),
  isDragging,
  disabled: toRef(props, "disabled"),
  handleElement,
});
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    role="group"
    :aria-label="columnLabel(value)"
    data-slot="kanban-column"
    :data-dragging="isDragging ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :data-over="isOver ? '' : undefined"
    :class="
      cn(
        'bg-muted/40 data-over:border-ring flex min-w-0 flex-1 flex-col gap-2 rounded-2xl border border-transparent p-2',
        // Without an overlay the column moves itself, so it stays at full and needs a solid fill.
        'data-dragging:opacity-40 data-dragging:data-dnd-dragging:bg-muted data-dragging:data-dnd-dragging:opacity-100 data-dragging:data-dnd-dragging:shadow-lg',
        !disableAnimation &&
          'motion-safe:transition-[opacity,border-color] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
        props.class,
      )
    "
  >
    <slot :is-dragging="isDragging" />
  </Primitive>
</template>

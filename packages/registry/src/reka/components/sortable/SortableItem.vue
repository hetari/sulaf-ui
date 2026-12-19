<script setup lang="ts">
import { useSortable } from "@dnd-kit/vue/sortable";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import { injectSortableContext, provideSortableItemContext } from "./context";
import { MOVE } from "./motion";
import type { SortableItemProps } from "./types";

const props = withDefaults(defineProps<SortableItemProps>(), { as: "div", disabled: false });
const forwarded = useForwardProps(reactiveOmit(props, "class", "value", "disabled"));

const { ids, animated, disableAnimation } = injectSortableContext();
const { forwardRef, currentElement } = useForwardExpose();

const handleElement = shallowRef<HTMLElement | null>(null);
const index = computed(() => ids.value.indexOf(props.value));

const { isDragging } = useSortable({
  id: () => props.value,
  index,
  element: currentElement,
  handle: () => handleElement.value,
  disabled: () => props.disabled,
  // `null` turns the dnd-kit transition off.
  transition: () => (animated.value ? MOVE : null),
});

provideSortableItemContext({ isDragging, disabled: toRef(props, "disabled"), handleElement });
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="sortable-item"
    :data-dragging="isDragging ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'data-dragging:opacity-40 data-disabled:pointer-events-none data-disabled:opacity-50',
        // dnd-kit sets `data-dnd-dragging` on the item only when no overlay moves in its place.
        'data-dragging:data-dnd-dragging:opacity-100 data-dragging:data-dnd-dragging:shadow-lg',
        !disableAnimation &&
          'motion-safe:transition-[opacity,box-shadow] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
        !handleElement &&
          'focus-visible:ring-ring/50 cursor-grab touch-manipulation outline-none focus-visible:ring-3 data-dragging:cursor-grabbing pointer-coarse:select-none',
        props.class,
      )
    "
  >
    <slot :is-dragging="isDragging" />
  </Primitive>
</template>

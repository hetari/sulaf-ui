<script setup lang="ts">
import { useSortable } from "@dnd-kit/vue/sortable";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import { injectSortableContext, provideSortableItemContext } from "./context";
import type { SortableItemProps } from "./types";

const props = withDefaults(defineProps<SortableItemProps>(), { as: "div", disabled: false });
const forwarded = useForwardProps(reactiveOmit(props, "class", "value", "disabled"));

const { ids, orientation } = injectSortableContext();
const { forwardRef, currentElement } = useForwardExpose();

const handleElement = shallowRef<HTMLElement | null>(null);
const index = computed(() => ids.value.indexOf(props.value));

const { isDragging } = useSortable({
  id: () => props.value,
  index,
  element: currentElement,
  handle: () => handleElement.value,
  disabled: () => props.disabled,
});

const hasHandle = computed(() => handleElement.value !== null);

provideSortableItemContext({
  isDragging,
  disabled: toRef(props, "disabled"),
  hasHandle,
  setHandleElement: (element) => {
    handleElement.value = element;
  },
});
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="sortable-item"
    :data-orientation="orientation"
    :data-dragging="isDragging ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'focus-visible:ring-ring/50 outline-none focus-visible:ring-[3px] data-dragging:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50',
        !hasHandle && 'cursor-grab data-dragging:cursor-grabbing',
        props.class,
      )
    "
  >
    <slot :is-dragging="isDragging" />
  </Primitive>
</template>

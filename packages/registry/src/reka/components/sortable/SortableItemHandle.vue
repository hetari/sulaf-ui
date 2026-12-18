<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnScopeDispose, watchImmediate } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectSortableItemContext } from "./context";
import type { SortableItemHandleProps } from "./types";

const props = withDefaults(defineProps<SortableItemHandleProps>(), {
  as: "button",
  disabled: undefined,
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const item = injectSortableItemContext();
const { forwardRef, currentElement } = useForwardExpose();

const disabled = computed(() => props.disabled ?? item.disabled.value);

watchImmediate(currentElement, (element) => {
  item.handleElement.value = element ?? null;
});
tryOnScopeDispose(() => {
  item.handleElement.value = null;
});
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    :type="as === 'button' ? 'button' : undefined"
    aria-label="Drag to reorder"
    data-slot="sortable-item-handle"
    :data-dragging="item.isDragging.value ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :disabled="disabled"
    :class="
      cn(
        'focus-visible:ring-ring/50 inline-flex shrink-0 cursor-grab touch-none items-center justify-center rounded-sm outline-none select-none focus-visible:ring-3 data-dragging:cursor-grabbing disabled:pointer-events-none disabled:opacity-50',
        'pointer-coarse:min-h-11 pointer-coarse:min-w-11',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

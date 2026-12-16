<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnScopeDispose, watchImmediate } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";

import { injectSortableContext } from "./context";
import type { SortableContentProps } from "./types";

const props = withDefaults(defineProps<SortableContentProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { orientation, contentElement } = injectSortableContext();
const { forwardRef, currentElement } = useForwardExpose();

watchImmediate(currentElement, (element) => {
  contentElement.value = element ?? null;
});
tryOnScopeDispose(() => {
  contentElement.value = null;
});

const layout = {
  vertical: "flex flex-col",
  horizontal: "flex",
  mixed: "flex flex-wrap",
};
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="sortable-content"
    :data-orientation="orientation"
    :class="cn('gap-2', layout[orientation], props.class)"
  >
    <slot />
  </Primitive>
</template>

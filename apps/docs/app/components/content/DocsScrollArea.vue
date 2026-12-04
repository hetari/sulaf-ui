<script setup lang="ts">
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { ScrollAreaRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<
  ScrollAreaRootProps & {
    class?: HTMLAttributes["class"];
    viewportClass?: HTMLAttributes["class"];
    /** Mount a horizontal scrollbar in addition to the default vertical bar */
    horizontal?: boolean;
  }
>();

const delegatedProps = reactiveOmit(props, "class", "viewportClass", "horizontal");

const rootClass = computed(() => cn("docs-scroll-area-root", props.class));

const mergedViewportClass = computed(() => cn(props.horizontal && "pb-2.5", props.viewportClass));
</script>

<template>
  <ScrollArea
    v-bind="delegatedProps"
    :horizontal="horizontal"
    :class="rootClass"
    :viewport-class="mergedViewportClass"
  >
    <slot />
  </ScrollArea>
</template>

<style scoped>
/*
  max-h-* on the ScrollArea root does not constrain Reka viewports using height: 100%.
  Height auto plus max-height inherit lets short content shrink and long content scroll.
*/
:deep([data-reka-scroll-area-viewport]) {
  height: auto !important;
  max-height: inherit;
  min-width: 0;
}

/* Reka hides native scrollbars; reveal custom bars while the pointer is over the area. */
:deep([data-slot="scroll-area-scrollbar"]) {
  z-index: 10;
  opacity: 0;
  transition: opacity 150ms ease;
}

.docs-scroll-area-root:hover :deep([data-slot="scroll-area-scrollbar"]),
.docs-scroll-area-root:focus-within :deep([data-slot="scroll-area-scrollbar"]) {
  opacity: 1;
}

:deep([data-slot="scroll-area-thumb"]) {
  background-color: color-mix(in oklab, var(--foreground) 25%, transparent) !important;
}
</style>

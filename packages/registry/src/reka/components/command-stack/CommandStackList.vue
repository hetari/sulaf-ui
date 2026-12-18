<script setup lang="ts">
import { CommandList } from "@sulaf/ui/components/ui/command";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { ListboxContentProps } from "reka-ui";
import { useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";
import { useTemplateRef, watch } from "vue";

import { injectCommandStackContext } from "./context";

const props = defineProps<ListboxContentProps & { class?: HTMLAttributes["class"] }>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { pages, activePage, isLoading, enter } = injectCommandStackContext();
const scrollArea = useTemplateRef<{ $el: HTMLElement }>("scrollArea");

function getViewport() {
  return scrollArea.value?.$el.querySelector<HTMLElement>("[data-slot=scroll-area-viewport]");
}

// Each page starts at the top. A deeper page comes from the end side, an earlier one from the start.
// `overflow-x-clip` on the root keeps the slide from scrolling the stack sideways.
watch(
  [activePage, () => pages.value.length],
  ([page, depth], [oldPage, oldDepth]) => {
    if (page === oldPage) return;
    const viewport = getViewport();
    viewport?.scrollTo({ top: 0 });
    enter(viewport, { x: Math.sign(depth - oldDepth) * 8 });
  },
  { flush: "post" },
);

// Loaded items fade in where the loader was.
watch(
  isLoading,
  (loading) => {
    if (!loading) enter(getViewport());
  },
  { flush: "post" },
);
</script>

<template>
  <ScrollArea
    ref="scrollArea"
    :class="
      cn(
        'flex max-h-[300px] flex-col overflow-x-clip *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1 *:data-[slot=scroll-area-viewport]:scroll-py-1',
        props.class,
      )
    "
  >
    <CommandList v-bind="forwarded" data-slot="command-stack-list" class="max-h-none p-1">
      <slot />
    </CommandList>
  </ScrollArea>
</template>

<script setup lang="ts">
import { CommandList } from "@sulaf/ui/components/ui/command";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useTimeoutFn } from "@vueuse/core";
import type { ListboxContentProps } from "reka-ui";
import { useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";
import { useTemplateRef, watch } from "vue";

import { injectCommandStackContext } from "./context";
import { PAGE_OFFSET, useCommandStackExit, useSmoothHeight } from "./useCommandStackMotion";

// Attributes such as `aria-label` belong on the list, not on the scroll area.
defineOptions({ inheritAttrs: false });

const props = defineProps<ListboxContentProps & { class?: HTMLAttributes["class"] }>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { pages, activePage, isLoading, disableAnimation, enter } = injectCommandStackContext();
const scrollArea = useTemplateRef<{ $el: HTMLElement }>("scrollArea");

function getViewport() {
  return scrollArea.value?.$el.querySelector<HTMLElement>("[data-slot=scroll-area-viewport]");
}

// The list takes its new height with a glide after a page change or a load. The search stays instant.
let glide = false;
// A page of the same height reports no resize, so the wish to glide runs out.
const { start: expireGlide } = useTimeoutFn(() => (glide = false), 100, { immediate: false });
function glideNext() {
  glide = true;
  expireGlide();
}

// A deeper page comes from the end side, an earlier one from the start, and the old one goes the
// other way. `overflow-clip` on the root keeps the slide from scrolling the stack sideways.
const leave = useCommandStackExit(disableAnimation);
let direction = 0;

// `sync`, so the old page is still in the DOM.
watch(
  () => [activePage.value, pages.value.length] as const,
  ([page, depth], [oldPage, oldDepth]) => {
    if (page === oldPage) return;
    direction = Math.sign(depth - oldDepth);
    leave(scrollArea.value?.$el, getViewport(), -direction * PAGE_OFFSET);
  },
  { flush: "sync" },
);

// Each page starts at the top.
watch(
  activePage,
  () => {
    const viewport = getViewport();
    viewport?.scrollTo({ top: 0 });
    glideNext();
    enter(viewport, { x: direction * PAGE_OFFSET });
  },
  { flush: "post" },
);

// Loaded items fade in together where the loader was.
watch(
  isLoading,
  (loading) => {
    if (loading) return;
    glideNext();
    enter(getViewport());
  },
  { flush: "post" },
);

const list = useTemplateRef<{ $el: HTMLElement }>("list");
useSmoothHeight(
  () => list.value?.$el,
  () => scrollArea.value?.$el,
  () => {
    const wanted = glide && !disableAnimation.value;
    glide = false;
    return wanted;
  },
);
</script>

<template>
  <ScrollArea
    ref="scrollArea"
    :class="
      cn(
        'flex max-h-[300px] flex-col overflow-clip *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1 *:data-[slot=scroll-area-viewport]:scroll-py-1',
        props.class,
      )
    "
  >
    <CommandList
      ref="list"
      aria-label="Suggestions"
      v-bind="{ ...forwarded, ...$attrs }"
      data-slot="command-stack-list"
      class="max-h-none p-1"
    >
      <slot />
    </CommandList>
  </ScrollArea>
</template>

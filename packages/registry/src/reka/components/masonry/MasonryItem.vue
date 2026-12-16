<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { unrefElement } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed, onWatcherCleanup, useTemplateRef, watch } from "vue";

import { injectMasonryContext, injectMasonryItemContext } from "./context";
import type { MasonryItemProps } from "./types";

const props = defineProps<MasonryItemProps>();

const context = injectMasonryContext();
const item = injectMasonryItemContext();

const primitive = useTemplateRef("primitive");
const element = computed(() => unrefElement(primitive) as HTMLElement | undefined);

watch(
  [element, item.index],
  ([node, index]) => {
    if (!node) return;
    context.register(index, node);
    onWatcherCleanup(() => context.unregister(node));
  },
  { immediate: true },
);

const style = computed(() => {
  const hidden = item.hidden.value;
  const scrolling = context.isScrolling.value && !hidden;
  return {
    position: "absolute" as const,
    writingMode: "horizontal-tb" as const,
    visibility: hidden ? ("hidden" as const) : ("visible" as const),
    // A child can set `visibility: visible`, but it cannot undo the opacity.
    opacity: hidden ? 0 : undefined,
    width: `${context.columnWidth.value}px`,
    // `inset-inline-start` puts the first column on the right in RTL.
    insetInlineStart: `${item.left.value ?? 0}px`,
    top: `${item.top.value ?? 0}px`,
    zIndex: hidden ? -1000 : undefined,
    transform: scrolling ? "translateZ(0)" : undefined,
    willChange: scrolling ? "transform" : undefined,
  };
});
</script>

<template>
  <Primitive
    ref="primitive"
    :as="as"
    :as-child="asChild"
    data-slot="masonry-item"
    :inert="item.hidden.value"
    :class="cn(props.class)"
    :style="style"
  >
    <slot />
  </Primitive>
</template>

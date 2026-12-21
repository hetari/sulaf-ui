<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { unrefElement } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed, onWatcherCleanup, shallowRef, useTemplateRef, watch } from "vue";

import { injectMasonryContext, injectMasonryItemContext } from "./context";
import type { MasonryItemProps } from "./types";
import { useMasonryGlide } from "./useMasonryGlide";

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

useMasonryGlide(element, item, context.animated);

// Only the first value counts. It ends with the animation, so a move in the DOM does not replay it.
const entering = shallowRef(item.isNew.value);

const style = computed(() => {
  const hidden = item.hidden.value;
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
    :class="
      cn(
        entering &&
          !item.hidden.value &&
          context.animated.value &&
          'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:animation-duration-300 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
        props.class,
      )
    "
    :style="style"
    @animationend.self="entering = false"
  >
    <slot />
  </Primitive>
</template>

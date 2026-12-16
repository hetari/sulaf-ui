<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useElementSize } from "@vueuse/core";
import { computed, useTemplateRef, watchEffect } from "vue";

import { useStackRootContext } from "./context";

const props = defineProps<{ index: number }>();

const root = useStackRootContext();
const el = useTemplateRef<HTMLElement>("el");

// The border box ignores the scale, so this is the natural height.
const { height } = useElementSize(el, undefined, { box: "border-box" });
watchEffect(() => root.setSize(props.index, height.value));

const front = computed(() => props.index === 0);
const visible = computed(() =>
  root.expanded ? props.index < root.expandedItemCount : props.index < root.itemCount,
);

const classes = computed(() =>
  cn(
    "start-0 w-full transition-[translate,scale,opacity] duration-300 ease-out motion-reduce:transition-none",
    "translate-y-(--stack-translate) scale-(--stack-scale) opacity-(--stack-opacity)",
    front.value ? "relative" : "absolute",
    root.side === "bottom" ? "bottom-0 origin-bottom" : "top-0 origin-top",
    !visible.value && "pointer-events-none",
    // Fills the gap between two items, so the pointer does not leave the stack.
    "after:absolute after:start-0 after:h-(--stack-gap) after:w-full after:content-['']",
    root.side === "bottom" ? "after:bottom-full" : "after:top-full",
  ),
);

const translate = computed(() => {
  if (!root.expanded) return props.index * root.offset;
  // An item is anchored on the side it moves from, so its own height counts, not the front one.
  let heights = 0;
  for (let i = 1; i <= props.index; i++) heights += root.sizes[i] ?? 0;
  return props.index * root.gap + heights;
});
const itemScale = computed(() => (root.expanded ? 1 : 1 - props.index * root.scale));
const opacity = computed(() => {
  if (!visible.value) return 0;
  return root.expanded ? 1 : 1 - props.index * 0.15;
});
</script>

<template>
  <div
    ref="el"
    data-slot="stack-item-wrapper"
    :data-index="index"
    :data-front="front"
    :data-visible="visible"
    :inert="!visible"
    :class="classes"
    :style="{
      '--stack-translate': `${root.side === 'top' ? -translate : translate}px`,
      '--stack-scale': itemScale,
      '--stack-opacity': opacity,
      '--stack-gap': `${root.gap}px`,
      zIndex: -index,
    }"
  >
    <slot />
  </div>
</template>

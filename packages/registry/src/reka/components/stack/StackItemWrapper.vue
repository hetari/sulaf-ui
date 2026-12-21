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

const translate = computed(() => {
  if (!root.expanded) return props.index * root.offset;
  // An item is anchored on the side it moves from, so its own height counts, not the front one.
  let heights = 0;
  for (let i = 1; i <= props.index; i++) heights += root.sizes[i] ?? 0;
  return props.index * root.gap + heights;
});
// Collapsed, an item taller than the front one is cut to its height, so only the edge peeks out.
// The other sides stay open, for shadows, focus rings and the gap filler.
const clipPath = computed(() => {
  const excess = (root.sizes[props.index] ?? 0) - (root.sizes[0] ?? 0);
  const cut = !root.expanded && excess > 0 ? `${excess}px` : "-100vmax";
  return root.side === "bottom"
    ? `inset(${cut} -100vmax -100vmax -100vmax)`
    : `inset(-100vmax -100vmax ${cut} -100vmax)`;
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
    :class="
      cn(
        'inset-s-0 w-full',
        root.animated && [
          // A critically damped spring: no overshoot.
          'ease-[linear(0,.015_2%,.053_4%,.106_6%,.169_8%,.235_10%,.303_12%,.402_15%,.493_18%,.601_22%,.691_26%,.763_30%,.832_35%,.883_40%,.919_45%,.945_50%,.975_60%,.989_70%,.996_80%,1)]',
          'duration-[440ms] motion-safe:transition-[translate,scale,opacity,clip-path] motion-reduce:transition-opacity motion-reduce:duration-150',
        ],
        'z-(--stack-z) translate-y-[calc(var(--stack-translate)+var(--stack-shift,0px))] scale-(--stack-scale) opacity-(--stack-opacity)',
        front ? 'relative' : 'absolute',
        root.side === 'bottom' ? 'bottom-0 origin-bottom' : 'top-0 origin-top',
        !visible && 'pointer-events-none',
        // Fills the gap between two items, so the pointer does not leave the stack.
        `after:absolute after:inset-s-0 after:h-(--stack-gap) after:w-full after:content-['']`,
        root.side === 'bottom' ? 'after:bottom-full' : 'after:top-full',
      )
    "
    :style="{
      '--stack-translate': `${root.side === 'top' ? -translate : translate}px`,
      '--stack-scale': itemScale,
      '--stack-opacity': opacity,
      '--stack-gap': `${root.gap}px`,
      // Steps of two leave room for an item that leaves, above the one that takes its place.
      '--stack-z': index * -2,
      clipPath,
    }"
  >
    <slot />
  </div>
</template>

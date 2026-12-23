<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxItem, useForwardProps } from "reka-ui";

import { useMarqueeSelectContext } from "./context";
import type { MarqueeSelectItemEmits, MarqueeSelectItemProps } from "./types";

const props = defineProps<MarqueeSelectItemProps>();
const emits = defineEmits<MarqueeSelectItemEmits>();
defineSlots<{
  /** The item's content. `selected` is `true` while the item is selected. */
  default?: (props: { selected: boolean }) => unknown;
}>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));
const { onItemSelect } = useMarqueeSelectContext();

function onSelect(event: MarqueeSelectItemEmits["select"][0]) {
  emits("select", event);
  if (!event.defaultPrevented) onItemSelect(event);
}
</script>

<template>
  <ListboxItem
    v-slot="slotProps"
    v-bind="forwarded"
    data-slot="marquee-select-item"
    draggable="false"
    :class="
      cn(
        'data-highlighted:bg-accent data-[state=checked]:bg-primary/10 data-[state=checked]:ring-primary/50 focus-visible:ring-ring/50 relative cursor-default touch-manipulation pointer-coarse:min-h-11 pointer-coarse:content-center rounded-xl p-2 text-sm outline-hidden select-none focus-visible:ring-3 data-disabled:pointer-events-none data-disabled:opacity-50 data-[state=checked]:ring-1 forced-colors:data-[state=checked]:outline-2 forced-colors:data-[state=checked]:outline-[Highlight] forced-colors:focus-visible:outline-dashed motion-safe:transition-[background-color,box-shadow] motion-safe:duration-150 [&_img]:pointer-events-none',
        props.class,
      )
    "
    @select="onSelect"
  >
    <slot v-bind="slotProps" />
  </ListboxItem>
</template>

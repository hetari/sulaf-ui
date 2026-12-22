<script setup lang="ts" generic="T extends Record<string, any>">
import { ScrollBar } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import type { VirtualItem, Virtualizer } from "@tanstack/vue-virtual";
import { useMediaQuery } from "@vueuse/core";
import { ScrollAreaRoot, ScrollAreaViewport, TreeVirtualizer } from "reka-ui";
import type { FlattenedItem } from "reka-ui";
import { h, useSlots } from "vue";

import type { TreeViewVirtualizerProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = defineProps<TreeViewVirtualizerProps<T>>();
defineSlots<{
  /** One row. Render exactly one `TreeViewItem` with `item.bind`. */
  default?: (props: {
    item: FlattenedItem<T>;
    virtualizer: Virtualizer<Element | Window, Element>;
    virtualItem: VirtualItem;
  }) => any;
}>();

const slots = useSlots();
const coarse = useMediaQuery("(pointer: coarse)");

// Reka clones the node that the slot returns, so the slot is passed on as it is.
function VirtualRows() {
  return h(
    TreeVirtualizer,
    {
      estimateSize: props.estimateSize ?? (coarse.value ? 48 : 40),
      overscan: props.overscan,
      textContent: props.textContent as ((item: Record<string, any>) => string) | undefined,
    },
    { default: slots.default },
  );
}
</script>

<template>
  <!--
    The virtualizer scrolls its parent element. The shadcn `ScrollArea` puts its own element
    between the two, so this part builds the scroll area and makes the virtualizer the viewport's
    only child.
  -->
  <ScrollAreaRoot
    v-bind="$attrs"
    data-slot="tree-view-virtualizer"
    :class="cn('relative -m-1 flex max-h-[19rem] flex-col', props.class)"
  >
    <!-- The rows take focus, so the viewport is not a tab stop of its own. -->
    <ScrollAreaViewport as-child tabindex="-1" class="min-h-0 flex-1 rounded-[inherit] p-1">
      <VirtualRows />
    </ScrollAreaViewport>
    <ScrollBar />
  </ScrollAreaRoot>
</template>

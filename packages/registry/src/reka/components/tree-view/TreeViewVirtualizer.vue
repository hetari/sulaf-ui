<script setup lang="ts" generic="T extends Record<string, any>">
import { cn } from "@sulaf/ui/lib/utils";
import type { VirtualItem, Virtualizer } from "@tanstack/vue-virtual";
import { useMediaQuery } from "@vueuse/core";
import { TreeVirtualizer } from "reka-ui";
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
  <!-- The virtualizer scrolls its parent element, so this part is its own scroll container. -->
  <div
    v-bind="$attrs"
    data-slot="tree-view-virtualizer"
    :class="cn('-m-1 max-h-[19rem] overflow-y-auto p-1', props.class)"
  >
    <VirtualRows />
  </div>
</template>

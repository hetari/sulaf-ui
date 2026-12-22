<script setup lang="ts">
import { JsonTreeView } from "@sulaf/registry/reka/components/json-tree-view";
import type { JsonTreeViewProps } from "@sulaf/registry/reka/components/json-tree-view";

// The props of `TreeView` that the preview panel cannot read from the item's type.
type TreeProps = {
  multiple?: boolean;
  propagateSelect?: boolean;
  bubbleSelect?: boolean;
  selectionBehavior?: "toggle" | "replace";
  disabled?: boolean;
  disableAnimation?: boolean;
  dir?: "ltr" | "rtl";
};

const props = withDefaults(defineProps<JsonTreeViewProps & TreeProps>(), {
  data: () => ({
    id: 4182,
    name: "Ada Lovelace",
    active: true,
    roles: ["admin", "editor"],
    profile: { city: "London", website: null, score: 98.5 },
  }),
  defaultExpandedDepth: 2,
  collapseStringsAfterLength: 30,
  groupArraysAfterLength: 100,
  maxPreviewItems: 3,
  showNonenumerable: true,
  quotesOnKeys: false,
  selectable: false,
  multiple: false,
  selectionBehavior: "toggle",
  dir: "ltr",
});
</script>

<template>
  <!-- The key mounts the tree again: the depth is only read once, and `multiple` changes the
    type of the selection. -->
  <JsonTreeView
    :key="`${props.defaultExpandedDepth}-${props.multiple}`"
    v-bind="props"
    aria-label="User"
    class="max-w-md"
  />
</template>

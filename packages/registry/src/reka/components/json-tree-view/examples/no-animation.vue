<script setup lang="ts">
import { JsonTreeView } from "@sulaf/registry/reka/components/json-tree-view";
import type { JsonTreeViewProps } from "@sulaf/registry/reka/components/json-tree-view";

const props = withDefaults(defineProps<JsonTreeViewProps & { disableAnimation?: boolean }>(), {
  data: () => ({ name: "sulaf", scripts: { dev: "nuxt dev", build: "nuxt build" } }),
  disableAnimation: true,
  defaultExpandedDepth: 1,
  collapseStringsAfterLength: 30,
  groupArraysAfterLength: 100,
  maxPreviewItems: 3,
  showNonenumerable: true,
  quotesOnKeys: false,
  selectable: false,
});
</script>

<template>
  <!-- The key mounts the tree again when the depth changes: it is only read once. -->
  <JsonTreeView
    :key="props.defaultExpandedDepth"
    v-bind="props"
    aria-label="Package"
    class="max-w-md"
  />
</template>

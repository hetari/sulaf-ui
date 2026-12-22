<script setup lang="ts">
import { JsonTreeView } from "@sulaf/registry/reka/components/json-tree-view";
import type { JsonTreeViewProps } from "@sulaf/registry/reka/components/json-tree-view";

const props = withDefaults(defineProps<JsonTreeViewProps>(), {
  data: () => ({
    permissions: new Map([
      ["ada", new Set(["read", "write"])],
      ["grace", new Set(["read"])],
    ]),
    created: new Date("2026-01-15T09:30:00Z"),
    big: 9007199254740993n,
    bytes: new Uint8Array([83, 117, 108, 97, 102]),
    error: new Error("Request failed"),
    greet: (name: string) => `Hello, ${name}`,
    missing: undefined,
  }),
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
    aria-label="JavaScript values"
    class="max-w-md"
  />
</template>

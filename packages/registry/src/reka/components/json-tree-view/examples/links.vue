<script setup lang="ts">
import { JsonTreeView } from "@sulaf/registry/reka/components/json-tree-view";
import type { JsonTreeViewProps } from "@sulaf/registry/reka/components/json-tree-view";

const props = withDefaults(defineProps<JsonTreeViewProps>(), {
  data: () => ({
    homepage: "https://sulaf-qzfg8h.cranl.net",
    repository: "https://github.com/hetari/sulaf",
    license: "MIT",
  }),
  defaultExpandedDepth: 1,
  collapseStringsAfterLength: 30,
  groupArraysAfterLength: 100,
  maxPreviewItems: 3,
  showNonenumerable: true,
  quotesOnKeys: false,
  selectable: false,
});

const isUrl = (value: unknown): value is string =>
  typeof value === "string" && value.startsWith("https://");
</script>

<template>
  <!-- The key mounts the tree again when the depth changes: it is only read once. -->
  <JsonTreeView
    :key="props.defaultExpandedDepth"
    v-bind="props"
    aria-label="Package"
    class="max-w-md"
  >
    <template #value="{ part, node }">
      <a
        v-if="isUrl(node.value)"
        :href="node.value"
        class="focus-visible:ring-ring/50 rounded-sm underline underline-offset-2 outline-none focus-visible:ring-3 focus-visible:ring-inset"
        target="_blank"
        rel="noreferrer"
        @click.stop
        @keydown.stop
      >
        {{ part.text }}
      </a>
      <template v-else>{{ part.text }}</template>
    </template>
  </JsonTreeView>
</template>

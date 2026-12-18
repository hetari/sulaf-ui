<script setup lang="ts">
import { FileIcon, FolderIcon, FolderOpenIcon } from "@lucide/vue";
import type { TreeViewProps } from "@sulaf/registry/reka/components/tree-view";

interface FileNode {
  name: string;
  children?: FileNode[];
}

const props = withDefaults(defineProps<TreeViewProps<FileNode>>(), {
  items: () => [
    {
      name: "src",
      children: [
        {
          name: "components",
          children: [{ name: "Button.vue" }, { name: "Card.vue" }],
        },
        { name: "App.vue" },
        { name: "main.ts" },
      ],
    },
    { name: "public", children: [{ name: "favicon.ico" }] },
    { name: "package.json" },
  ],
  // A function prop takes the function itself as its default, not a factory.
  getKey: (node: FileNode) => node.name,
  multiple: true,
  propagateSelect: true,
  bubbleSelect: true,
  defaultExpanded: () => ["src", "components"],
});
</script>

<template>
  <TreeView v-slot="{ flattenItems }" v-bind="props" aria-label="Project files" class="max-w-xs">
    <TreeViewItem
      v-for="item in flattenItems"
      :key="item._id"
      v-slot="{ isExpanded }"
      v-bind="item.bind"
    >
      <component
        :is="!item.hasChildren ? FileIcon : isExpanded ? FolderOpenIcon : FolderIcon"
        aria-hidden="true"
      />
      <span class="truncate" :title="item.value.name">{{ item.value.name }}</span>
    </TreeViewItem>
  </TreeView>
</template>

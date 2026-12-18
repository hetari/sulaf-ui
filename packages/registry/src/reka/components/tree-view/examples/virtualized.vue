<script setup lang="ts">
import { FileIcon, FolderIcon, FolderOpenIcon } from "@lucide/vue";
import type { TreeViewProps } from "@sulaf/registry/reka/components/tree-view";

interface FileNode {
  name: string;
  children?: FileNode[];
}

const props = withDefaults(defineProps<TreeViewProps<FileNode>>(), {
  items: () =>
    Array.from({ length: 50 }, (_, folder) => ({
      name: `folder-${folder + 1}`,
      children: Array.from({ length: 100 }, (__, file) => ({
        name: `file-${folder + 1}-${file + 1}.ts`,
      })),
    })),
  // A function prop takes the function itself as its default, not a factory.
  getKey: (node: FileNode) => node.name,
  defaultExpanded: () => ["folder-1", "folder-2"],
});

const textContent = (node: FileNode) => node.name;
</script>

<template>
  <TreeView v-bind="props" aria-label="Project files" class="max-w-xs">
    <TreeViewVirtualizer v-slot="{ item }" :text-content="textContent">
      <TreeViewItem v-slot="{ isExpanded }" v-bind="item.bind">
        <component
          :is="!item.hasChildren ? FileIcon : isExpanded ? FolderOpenIcon : FolderIcon"
          aria-hidden="true"
        />
        <span class="truncate" :title="item.value.name">{{ item.value.name }}</span>
      </TreeViewItem>
    </TreeViewVirtualizer>
  </TreeView>
</template>

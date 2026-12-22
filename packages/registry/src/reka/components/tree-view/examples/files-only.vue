<script setup lang="ts">
import { FileIcon, FolderIcon, FolderOpenIcon } from "@lucide/vue";
import type { TreeViewProps } from "@sulaf/registry/reka/components/tree-view";
import type { TreeItemSelectEvent } from "reka-ui";

interface FileNode {
  name: string;
  children?: FileNode[];
}

// The props of the Reka tree that the preview panel cannot read from the item's type.
type TreeProps = {
  multiple?: boolean;
  propagateSelect?: boolean;
  bubbleSelect?: boolean;
  selectionBehavior?: "toggle" | "replace";
  disabled?: boolean;
  loop?: boolean;
  dir?: "ltr" | "rtl";
  disableAnimation?: boolean;
};

const props = withDefaults(defineProps<TreeViewProps<FileNode> & TreeProps>(), {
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
  selectionBehavior: "toggle",
  defaultExpanded: () => ["src"],
});

// Read the item from the event: the focused row also sends `select` for rows that are not on screen.
function keepFoldersUnselected(event: TreeItemSelectEvent<FileNode>) {
  if (event.detail.value?.children) event.preventDefault();
}
</script>

<template>
  <!-- `multiple` changes the type of the selection, so the tree mounts again. -->
  <TreeView
    :key="String(props.multiple)"
    v-slot="{ flattenItems }"
    v-bind="props"
    aria-label="Project files"
    class="max-w-xs"
  >
    <TreeViewItem
      v-for="item in flattenItems"
      :key="item._id"
      v-slot="{ isExpanded }"
      v-bind="item.bind"
      @select="keepFoldersUnselected"
    >
      <component
        :is="!item.hasChildren ? FileIcon : isExpanded ? FolderOpenIcon : FolderIcon"
        aria-hidden="true"
      />
      <span class="truncate" :title="item.value.name">{{ item.value.name }}</span>
    </TreeViewItem>
  </TreeView>
</template>

<script setup lang="ts">
import { FileIcon, FolderIcon, FolderOpenIcon } from "@lucide/vue";
import type { TreeViewProps } from "@sulaf/registry/reka/components/tree-view";
import { reactiveOmit } from "@vueuse/core";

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
  /** @preview min=24 max=80 step=4 */
  estimateSize?: number;
  /** @preview min=0 max=40 step=1 */
  overscan?: number;
};

const props = withDefaults(defineProps<TreeViewProps<FileNode> & TreeProps>(), {
  items: () =>
    Array.from({ length: 50 }, (_, folder) => ({
      name: `folder-${folder + 1}`,
      children: Array.from({ length: 100 }, (__, file) => ({
        name: `file-${folder + 1}-${file + 1}.ts`,
      })),
    })),
  // A function prop takes the function itself as its default, not a factory.
  getKey: (node: FileNode) => node.name,
  selectionBehavior: "toggle",
  defaultExpanded: () => ["folder-1", "folder-2"],
  overscan: 12,
});

const textContent = (node: FileNode) => node.name;
// `estimateSize` and `overscan` belong to the virtualizer, not to the tree.
const treeProps = reactiveOmit(props, "estimateSize", "overscan");
</script>

<template>
  <!-- `multiple` changes the type of the selection, so the tree mounts again. -->
  <TreeView
    :key="String(props.multiple)"
    v-bind="treeProps"
    aria-label="Project files"
    class="max-w-xs"
  >
    <!-- The sizes are read once, so a new value mounts the list again. -->
    <TreeViewVirtualizer
      :key="`${props.estimateSize}-${props.overscan}`"
      v-slot="{ item }"
      :estimate-size="props.estimateSize"
      :overscan="props.overscan"
      :text-content="textContent"
    >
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

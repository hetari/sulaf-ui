<script setup lang="ts">
import { FileIcon, FolderIcon, FolderOpenIcon } from "@lucide/vue";
import type { TreeViewProps } from "@sulaf/registry/reka/components/tree-view";
import { Button } from "@sulaf/ui/components/ui/button";
import { computed, ref, watch } from "vue";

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
});

// One item, or a list with `multiple`.
const selected = ref<FileNode | FileNode[]>();
const expanded = ref<string[]>(["src"]);
const folders = ["src", "components", "public"];

const selectedNames = computed(() =>
  [selected.value ?? []]
    .flat()
    .map((node) => node.name)
    .join(", "),
);
watch(
  () => props.multiple,
  () => (selected.value = undefined),
);
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <div class="flex gap-2">
      <Button variant="outline" size="sm" class="pointer-coarse:h-11" @click="expanded = folders">
        Expand all
      </Button>
      <Button variant="outline" size="sm" class="pointer-coarse:h-11" @click="expanded = []">
        Collapse all
      </Button>
    </div>
    <!-- `multiple` changes the type of the selection, so the tree mounts again. -->
    <TreeView
      :key="String(props.multiple)"
      v-slot="{ flattenItems }"
      v-bind="props"
      v-model="selected"
      v-model:expanded="expanded"
      aria-label="Project files"
    >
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
    <p class="text-muted-foreground text-xs wrap-anywhere">
      Selected: {{ selectedNames || "none" }}
    </p>
  </div>
</template>

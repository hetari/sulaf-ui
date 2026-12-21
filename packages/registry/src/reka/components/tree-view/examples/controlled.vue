<script setup lang="ts">
import { FileIcon, FolderIcon, FolderOpenIcon } from "@lucide/vue";
import type { TreeViewProps } from "@sulaf/registry/reka/components/tree-view";
import { ref } from "vue";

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
});

const selected = ref<FileNode>();
const expanded = ref<string[]>(["src"]);
const folders = ["src", "components", "public"];
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <div class="flex gap-2">
      <Button variant="outline" size="sm" @click="expanded = folders">Expand all</Button>
      <Button variant="outline" size="sm" @click="expanded = []">Collapse all</Button>
    </div>
    <TreeView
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
    <p class="text-muted-foreground text-xs">Selected: {{ selected?.name ?? "none" }}</p>
  </div>
</template>

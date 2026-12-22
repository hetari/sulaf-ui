<script setup lang="ts">
import { FileTextIcon, FolderIcon, ImageIcon } from "@lucide/vue";
import type { MarqueeSelectProps } from "@sulaf/registry/reka/components/marquee-select";
import { ref } from "vue";

// The panel does not read Reka's props, so the demo lists the ones to change.
const props = withDefaults(
  defineProps<
    MarqueeSelectProps & {
      orientation?: "horizontal" | "vertical";
      selectionBehavior?: "toggle" | "replace";
      disabled?: boolean;
      loop?: boolean;
      highlightOnHover?: boolean;
      keepFocusOnValueChange?: boolean;
      max?: number;
    }
  >(),
  {
    orientation: "horizontal",
    multiple: true,
    selectionBehavior: "replace",
    intersect: "touch",
    threshold: 4,
    max: 0,
    disabled: false,
    loop: false,
    highlightOnHover: false,
    keepFocusOnValueChange: true,
    disableAnimation: false,
  },
);

const selected = ref<string[]>([]);
const files = [
  { name: "Brand", icon: FolderIcon },
  { name: "Invoices", icon: FolderIcon },
  { name: "Cover.png", icon: ImageIcon },
  { name: "Dune.jpg", icon: ImageIcon },
  { name: "Harbor.jpg", icon: ImageIcon },
  { name: "Notes.md", icon: FileTextIcon },
  { name: "Plan.pdf", icon: FileTextIcon },
  { name: "Roadmap.md", icon: FileTextIcon },
  { name: "Studio.jpg", icon: ImageIcon },
  { name: "Terms.pdf", icon: FileTextIcon },
  { name: "Team.png", icon: ImageIcon },
  { name: "Archive", icon: FolderIcon },
];
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-2">
    <MarqueeSelect v-bind="props" v-model="selected">
      <MarqueeSelectContent aria-label="Files" class="grid grid-cols-3 gap-3 p-4 sm:grid-cols-4">
        <MarqueeSelectItem
          v-for="file in files"
          :key="file.name"
          :value="file.name"
          class="flex flex-col items-center gap-2 py-3"
        >
          <component :is="file.icon" aria-hidden="true" class="text-muted-foreground size-8" />
          <span class="max-w-full truncate text-xs" :title="file.name">{{ file.name }}</span>
        </MarqueeSelectItem>
      </MarqueeSelectContent>
    </MarqueeSelect>
    <p class="text-muted-foreground text-xs tabular-nums">
      <template v-if="selected.length">{{ selected.length }} selected</template>
      <template v-else>
        <span class="pointer-coarse:hidden">Drag from empty space to select files</span>
        <span class="hidden pointer-coarse:inline">Tap files to select them</span>
      </template>
    </p>
  </div>
</template>

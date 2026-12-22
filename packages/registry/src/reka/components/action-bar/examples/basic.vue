<script setup lang="ts">
import { ArchiveIcon, Copy, Trash2Icon } from "@lucide/vue";
import { useCached } from "@vueuse/core";
import { computed, ref, useId } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), {
  open: undefined,
  loop: true,
  orientation: "horizontal",
  side: "bottom",
  align: "center",
  sideOffset: 16,
  alignOffset: 16,
});

const titleId = useId();

const files = ref(["Report.pdf", "Roadmap.md", "Budget.xlsx", "Logo.svg"]);
const selected = ref<string[]>([]);
// Keeps the last count while the bar fades out.
const count = useCached(
  computed(() => selected.value.length),
  (next) => next === 0,
);

function toggle(file: string) {
  selected.value = selected.value.includes(file)
    ? selected.value.filter((name) => name !== file)
    : [...selected.value, file];
}

// Names are the keys and the selection values, so each copy needs its own.
function copyName(file: string) {
  let name = `Copy of ${file}`;
  for (let n = 2; files.value.includes(name); n++) name = `Copy ${n} of ${file}`;
  return name;
}

const counted = () => `${selected.value.length} ${selected.value.length === 1 ? "file" : "files"}`;

function duplicate() {
  files.value = files.value.flatMap((file) =>
    selected.value.includes(file) ? [file, copyName(file)] : [file],
  );
  toast(`${counted()} duplicated`);
}

function archive() {
  toast(`${counted()} archived`);
}

// Delete at once and offer the way back, so there is nothing to confirm.
function remove() {
  const removed = selected.value;
  const before = files.value;
  files.value = before.filter((file) => !removed.includes(file));
  toast(`${counted()} deleted`, {
    duration: 6000,
    action: {
      label: "Undo",
      // Keeps the old order, and any file added since.
      onClick: () => {
        const added = files.value.filter((file) => !before.includes(file));
        files.value = [
          ...before.filter((file) => removed.includes(file) || files.value.includes(file)),
          ...added,
        ];
      },
    },
  });
}
</script>

<template>
  <div role="group" :aria-labelledby="titleId" class="flex w-full max-w-sm flex-col gap-1">
    <p :id="titleId" class="text-sm font-medium">Files</p>
    <label
      v-for="file in files"
      :key="file"
      class="flex cursor-pointer items-center gap-3 rounded-xl p-2 text-sm hover:bg-muted/60 has-data-[state=checked]:bg-muted"
    >
      <Checkbox
        :model-value="selected.includes(file)"
        @update:model-value="toggle(file)"
        @keydown.enter="toggle(file)"
      />
      {{ file }}
    </label>
    <ActionBar v-bind="props" :open="selected.length > 0" @update:open="selected = []">
      <ActionBarSelection>
        <span>{{ count }} selected</span>
        <ActionBarSeparator class="h-4" />
        <ActionBarClose />
      </ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarGroup>
        <ActionBarItem @select="duplicate"><Copy /> Duplicate</ActionBarItem>
        <ActionBarItem @select="archive"><ArchiveIcon /> Archive</ActionBarItem>
        <ActionBarItem variant="destructive" @select="remove"><Trash2Icon /> Delete</ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

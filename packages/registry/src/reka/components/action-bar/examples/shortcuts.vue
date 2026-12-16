<script setup lang="ts">
import { Trash2Icon, X } from "@lucide/vue";
import { useCached } from "@vueuse/core";
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const files = ref(["Draft 1", "Draft 2", "Draft 3", "Draft 4"]);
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

function remove() {
  files.value = files.value.filter((file) => !selected.value.includes(file));
  toast(`Deleted ${selected.value.length} files`);
  selected.value = [];
}

// Bound to the list and the bar, so typing elsewhere on the page never removes a draft.
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Delete" && selected.value.length > 0) remove();
  if (event.key.toLowerCase() === "a" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    selected.value = [...files.value];
  }
}
</script>

<template>
  <div
    tabindex="0"
    class="flex w-full max-w-sm flex-col gap-2 rounded-lg outline-none"
    @keydown="onKeydown"
  >
    <p class="text-sm text-muted-foreground">
      Click here. Press <Kbd>Ctrl</Kbd> + <Kbd>A</Kbd> to select all, <Kbd>Delete</Kbd> to remove
      and <Kbd>Esc</Kbd> to clear.
    </p>
    <label
      v-for="file in files"
      :key="file"
      class="flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3 text-sm has-data-[state=checked]:bg-accent"
    >
      <Checkbox :model-value="selected.includes(file)" @update:model-value="toggle(file)" />
      {{ file }}
    </label>
    <ActionBar
      v-bind="props"
      :open="selected.length > 0"
      @update:open="selected = []"
      @keydown="onKeydown"
    >
      <ActionBarSelection>
        <span>{{ count }} selected</span>
        <ActionBarSeparator class="h-4" />
        <ActionBarClose><X /></ActionBarClose>
      </ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarGroup>
        <ActionBarItem variant="destructive" @select="remove">
          <Trash2Icon /> Delete <Kbd>Del</Kbd>
        </ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

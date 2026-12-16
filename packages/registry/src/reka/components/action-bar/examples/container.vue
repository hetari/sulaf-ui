<script setup lang="ts">
import { Trash2Icon, X } from "@lucide/vue";
import { useCached } from "@vueuse/core";
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const files = ["Note 1", "Note 2", "Note 3"];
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
  toast(`Deleted ${selected.value.length} notes`);
}
</script>

<template>
  <div class="relative flex min-h-72 w-full max-w-md flex-col gap-2 rounded-xl border p-3">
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
      class="absolute"
      disable-portal
      @update:open="selected = []"
    >
      <ActionBarSelection>
        <span>{{ count }} selected</span>
        <ActionBarSeparator class="h-4" />
        <ActionBarClose><X /></ActionBarClose>
      </ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarGroup>
        <ActionBarItem variant="destructive" @select="remove"><Trash2Icon /> Delete</ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

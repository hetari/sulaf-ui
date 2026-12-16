<script setup lang="ts">
import { ArchiveIcon, X } from "@lucide/vue";
import { useCached, useTimeoutFn } from "@vueuse/core";
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const files = ["Backup A", "Backup B", "Backup C"];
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

const pending = ref(false);
// The selection can change while the work runs.
let submitted: string[] = [];
const { start } = useTimeoutFn(
  () => {
    pending.value = false;
    toast(`Archived ${submitted.length} backups`);
    selected.value = selected.value.filter((name) => !submitted.includes(name));
  },
  1500,
  { immediate: false },
);

function archive(event: MouseEvent) {
  // Keep the bar open until the work ends.
  event.preventDefault();
  pending.value = true;
  submitted = [...selected.value];
  start();
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <label
      v-for="file in files"
      :key="file"
      class="flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3 text-sm has-data-[state=checked]:bg-accent"
    >
      <Checkbox :model-value="selected.includes(file)" @update:model-value="toggle(file)" />
      {{ file }}
    </label>
    <ActionBar v-bind="props" :open="selected.length > 0" @update:open="selected = []">
      <ActionBarSelection>
        <span>{{ count }} selected</span>
        <ActionBarSeparator class="h-4" />
        <ActionBarClose><X /></ActionBarClose>
      </ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarGroup>
        <ActionBarItem :disabled="pending" @select="archive">
          <Spinner v-if="pending" />
          <ArchiveIcon v-else />
          {{ pending ? "Archiving" : "Archive" }}
        </ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

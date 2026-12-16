<script setup lang="ts">
import { FolderIcon, TagIcon, X } from "@lucide/vue";
import { useCached } from "@vueuse/core";
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const files = ["Invoice 001", "Invoice 002", "Invoice 003"];
const folders = ["Inbox", "Clients", "Archive"];
const tags = ["Paid", "Overdue"];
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

function move(folder: string) {
  toast(`Moved to ${folder}`);
  selected.value = [];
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
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <ActionBarItem @select="$event.preventDefault()"><FolderIcon /> Move to</ActionBarItem>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top">
            <DropdownMenuGroup>
              <DropdownMenuItem v-for="folder in folders" :key="folder" @select="move(folder)">
                {{ folder }}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <ActionBarItem @select="$event.preventDefault()"><TagIcon /> Tag</ActionBarItem>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top">
            <DropdownMenuGroup>
              <DropdownMenuItem v-for="tag in tags" :key="tag" @select="toast(`Tagged as ${tag}`)">
                {{ tag }}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

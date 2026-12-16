<script setup lang="ts">
import { ArchiveIcon, Copy, StarIcon, Trash2Icon, X } from "@lucide/vue";
import { useCached } from "@vueuse/core";
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const files = ["Photo 1", "Photo 2", "Photo 3"];
const actions = [
  { label: "Favorite", icon: "star" },
  { label: "Copy", icon: "copy" },
  { label: "Archive", icon: "archive" },
  { label: "Delete", icon: "delete" },
];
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
        <TooltipProvider>
          <Tooltip v-for="action in actions" :key="action.label">
            <TooltipTrigger as-child>
              <ActionBarItem
                size="icon-sm"
                :aria-label="action.label"
                @select="toast(`${action.label}: ${selected.length} photos`)"
              >
                <StarIcon v-if="action.icon === 'star'" />
                <Copy v-else-if="action.icon === 'copy'" />
                <ArchiveIcon v-else-if="action.icon === 'archive'" />
                <Trash2Icon v-else />
              </ActionBarItem>
            </TooltipTrigger>
            <TooltipContent>{{ action.label }}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

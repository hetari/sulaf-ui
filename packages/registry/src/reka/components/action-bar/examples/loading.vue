<script setup lang="ts">
import { ArchiveIcon } from "@lucide/vue";
import { useCached, useTimeoutFn } from "@vueuse/core";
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

const files = ["Monday backup", "Tuesday backup", "Wednesday backup"];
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

// The selection can change while the work runs.
let submitted: string[] = [];
const { start, isPending } = useTimeoutFn(
  () => {
    toast(`Archived ${submitted.length} ${submitted.length === 1 ? "backup" : "backups"}`);
    selected.value = selected.value.filter((name) => !submitted.includes(name));
  },
  1500,
  { immediate: false },
);

function archive(event: MouseEvent) {
  // Keep the bar open until the work ends.
  event.preventDefault();
  if (isPending.value) return;
  submitted = [...selected.value];
  start();
}
</script>

<template>
  <div role="group" :aria-labelledby="titleId" class="flex w-full max-w-sm flex-col gap-1">
    <p :id="titleId" class="text-sm font-medium">Backups</p>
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
        <!-- `disabled` would drop focus, so the button only says it is disabled. -->
        <ActionBarItem
          :aria-disabled="isPending"
          class="aria-disabled:opacity-50"
          @select="archive"
        >
          <Spinner v-if="isPending" />
          <ArchiveIcon v-else />
          {{ isPending ? "Archiving" : "Archive" }}
        </ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

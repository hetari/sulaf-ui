<script setup lang="ts">
import { ArchiveIcon, Copy, ShareIcon, Trash2Icon } from "@lucide/vue";
import { useCached } from "@vueuse/core";
import { computed, ref, useId } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), {
  open: undefined,
  loop: true,
  orientation: "vertical",
  side: "bottom",
  align: "end",
  sideOffset: 16,
  alignOffset: 16,
});

const titleId = useId();
const files = ["Intro.mp4", "Teaser.mp4", "Outtakes.mp4"];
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

const counted = () =>
  `${selected.value.length} ${selected.value.length === 1 ? "video" : "videos"}`;

function notify(action: string) {
  toast(`${counted()} ${action.toLowerCase()}`);
}
</script>

<template>
  <div role="group" :aria-labelledby="titleId" class="flex w-full max-w-sm flex-col gap-1">
    <p :id="titleId" class="text-sm font-medium">Videos</p>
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
        <ActionBarItem @select="notify('Shared')"><ShareIcon /> Share</ActionBarItem>
        <ActionBarItem @select="notify('Duplicated')"><Copy /> Duplicate</ActionBarItem>
        <ActionBarItem @select="notify('Archived')"><ArchiveIcon /> Archive</ActionBarItem>
        <ActionBarItem variant="destructive" @select="notify('Deleted')"
          ><Trash2Icon /> Delete</ActionBarItem
        >
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

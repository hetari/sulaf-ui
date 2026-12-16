<script setup lang="ts">
import { Trash2Icon, X } from "@lucide/vue";
import { useCached } from "@vueuse/core";
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const files = ref(["Project Alpha", "Project Beta", "Project Gamma"]);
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

const confirming = ref(false);

function remove() {
  files.value = files.value.filter((file) => !selected.value.includes(file));
  toast(`Deleted ${selected.value.length} projects`);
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
        <ActionBarItem
          variant="destructive"
          @select="
            $event.preventDefault();
            confirming = true;
          "
        >
          <Trash2Icon /> Delete
        </ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
    <AlertDialog v-model:open="confirming">
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {{ count }} projects?</AlertDialogTitle>
          <AlertDialogDescription>You cannot undo this.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction @click="remove">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
</template>

<script setup lang="ts">
import { Copy, DownloadIcon } from "@lucide/vue";
import { useCached, useClipboard } from "@vueuse/core";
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

const users = [
  { name: "Amina Saleh", role: "Designer" },
  { name: "Omar Nabil", role: "Developer" },
  { name: "Lina Haddad", role: "Manager" },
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

const all = computed(() => {
  if (selected.value.length === 0) return false;
  return selected.value.length === users.length ? true : "indeterminate";
});
const { copy } = useClipboard();

function copyNames() {
  copy(selected.value.join(", "));
  toast("Names copied");
}

const counted = () => `${selected.value.length} ${selected.value.length === 1 ? "user" : "users"}`;

function exportUsers() {
  toast(`${counted()} exported`);
}
</script>

<template>
  <div role="group" :aria-labelledby="titleId" class="flex w-full max-w-md flex-col gap-2">
    <p :id="titleId" class="text-sm font-medium">Users</p>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead class="w-10">
            <Checkbox
              aria-label="Select all"
              :model-value="all"
              @update:model-value="selected = $event ? users.map((user) => user.name) : []"
            />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow
          v-for="user in users"
          :key="user.name"
          :data-state="selected.includes(user.name) ? 'selected' : undefined"
        >
          <TableCell>
            <Checkbox
              :aria-label="`Select ${user.name}`"
              :model-value="selected.includes(user.name)"
              @update:model-value="toggle(user.name)"
              @keydown.enter="toggle(user.name)"
            />
          </TableCell>
          <TableCell>{{ user.name }}</TableCell>
          <TableCell class="text-muted-foreground">{{ user.role }}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
    <ActionBar v-bind="props" :open="selected.length > 0" @update:open="selected = []">
      <ActionBarSelection>
        <span>{{ count }} selected</span>
        <ActionBarSeparator class="h-4" />
        <ActionBarClose />
      </ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarGroup>
        <ActionBarItem @select="copyNames"><Copy /> Copy names</ActionBarItem>
        <ActionBarItem @select="exportUsers"><DownloadIcon /> Export</ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>

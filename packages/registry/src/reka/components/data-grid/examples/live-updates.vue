<script setup lang="ts">
import { useDataGrid } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridColumnDef, DataGridProps } from "@sulaf/registry/reka/components/data-grid";
import { useIntervalFn } from "@vueuse/core";
import { ref } from "vue";

const props = withDefaults(defineProps<Omit<DataGridProps, "grid">>(), {
  height: 340,
  stretchColumns: true,
});

type Person = {
  id: string;
  name: string;
  role: string;
  salary: number;
  start: string;
};

const names = [
  "Lina Haddad",
  "Marcus Webb",
  "Priya Nair",
  "Tomás Rivera",
  "Yuki Tanaka",
  "Amara Okafor",
  "Jonas Berg",
];
const roles = ["engineer", "designer"];

const data = ref<Person[]>(
  Array.from({ length: 20 }, (_, i) => ({
    id: String(i + 1),
    name: names[i % names.length]!,
    role: roles[i % roles.length]!,
    salary: 52_000 + ((i * 7_300) % 60_000),
    start: `202${i % 6}-0${(i % 9) + 1}-1${i % 10}`,
  })),
);

const columns: DataGridColumnDef<Person>[] = [
  { accessorKey: "name", header: "Name", size: 180 },
  {
    accessorKey: "role",
    header: "Role",
    meta: {
      variant: "select",
      options: [
        { label: "Engineer", value: "engineer" },
        { label: "Designer", value: "designer" },
      ],
    },
  },
  { accessorKey: "salary", header: "Salary", meta: { variant: "number", min: 0 } },
  { accessorKey: "start", header: "Start", meta: { variant: "date" } },
];

const grid = useDataGrid({
  data,
  columns,
  getRowId: (person) => person.id,
});

let turn = 0;
const { isActive, pause, resume } = useIntervalFn(
  () => {
    const person = data.value[(turn++ * 3) % 8];
    if (!person) return;
    grid.updateCells(
      { rowId: person.id, columnId: "salary", value: person.salary + 250 },
      { history: false },
    );
  },
  1500,
  { immediate: false },
);
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <Button variant="outline" size="sm" class="self-start" @click="isActive ? pause() : resume()">
      {{ isActive ? "Stop" : "Start" }} updates
    </Button>
    <DataGrid v-bind="props" :grid="grid" aria-label="People" />
  </div>
</template>

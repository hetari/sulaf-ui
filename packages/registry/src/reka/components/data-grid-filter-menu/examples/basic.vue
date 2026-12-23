<script setup lang="ts">
import { useDataGrid } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridColumnDef } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridFilterMenuProps } from "@sulaf/registry/reka/components/data-grid-filter-menu";
import { ref } from "vue";

const props = withDefaults(defineProps<Omit<DataGridFilterMenuProps, "grid">>(), {
  align: "end",
  sideOffset: 4,
  disableAnimation: false,
});

type Person = {
  id: string;
  name: string;
  role: string;
  salary: number;
  start: string;
};

const names = ["Ada Lovelace", "Alan Turing", "Omar Khayyam"];
const roles = ["engineer", "designer"];

const data = ref<Person[]>(
  Array.from({ length: 30 }, (_, i) => ({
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
  initialState: {
    columnFilters: [{ id: "role", value: { operator: "isAnyOf", value: ["engineer"] } }],
  },
});
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="flex justify-end">
      <DataGridFilterMenu v-bind="props" :grid="grid" />
    </div>
    <DataGrid
      :grid="grid"
      :height="300"
      stretch-columns
      :disable-animation="props.disableAnimation"
      aria-label="People"
    />
  </div>
</template>

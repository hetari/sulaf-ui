<script setup lang="ts">
import { useDataGrid } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridColumnDef, DataGridProps } from "@sulaf/registry/reka/components/data-grid";
import { getDataGridActionsColumn } from "@sulaf/registry/reka/components/data-grid-actions-column";
import { getDataGridSelectColumn } from "@sulaf/registry/reka/components/data-grid-select-column";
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
  Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1),
    name: names[i % names.length]!,
    role: roles[i % roles.length]!,
    salary: 52_000 + ((i * 7_300) % 60_000),
    start: `202${i % 6}-0${(i % 9) + 1}-1${i % 10}`,
  })),
);

const columns: DataGridColumnDef<Person>[] = [
  getDataGridSelectColumn<Person>(),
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
  getDataGridActionsColumn<Person>({
    actions: ({ row, rowId, grid }) => [
      {
        label: "Duplicate",
        onSelect: () => grid.addRows([{ ...row, id: crypto.randomUUID() }], { afterRowId: rowId }),
      },
      {
        label: "Delete",
        variant: "destructive",
        separator: true,
        onSelect: () => grid.deleteRows([rowId]),
      },
    ],
  }),
];

const grid = useDataGrid({
  data,
  columns,
  getRowId: (person) => person.id,
  enableRowDeletion: true,
  createRow: () => ({
    id: crypto.randomUUID(),
    name: "",
    role: "engineer",
    salary: 0,
    start: "",
  }),
});
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" :disabled="!grid.canUndo" @click="grid.undo()">
        Undo
      </Button>
      <Button variant="outline" size="sm" :disabled="!grid.canRedo" @click="grid.redo()">
        Redo
      </Button>
      <Button
        variant="outline"
        size="sm"
        class="ms-auto"
        :disabled="!grid.table.getSelectedRowIds().length"
        @click="grid.deleteSelectedRows()"
      >
        Delete selected
      </Button>
    </div>
    <DataGrid v-bind="props" :grid="grid" aria-label="People" />
  </div>
</template>

<script setup lang="ts">
import { useDataGrid } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridColumnDef } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridRuleMenuProps } from "@sulaf/registry/reka/components/data-grid-rule-menu";
import { computed, ref } from "vue";

const props = withDefaults(defineProps<Omit<DataGridRuleMenuProps, "columns" | "createRule">>(), {
  label: "Freeze",
  title: "Columns that stay in place",
  emptyTitle: "No frozen columns",
  addLabel: "Add column",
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
  initialState: { columnPinning: { start: ["name"], end: [] } },
});

const createRule = (column: { id: string }) => ({ id: column.id });

const frozen = computed({
  get: () => grid.table.atoms.columnPinning.get().start.map((id) => ({ id })),
  set: (rules) =>
    grid.table.setColumnPinning((pinning) => ({ ...pinning, start: rules.map(({ id }) => id) })),
});
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="flex justify-end">
      <DataGridRuleMenu
        v-bind="props"
        v-model="frozen"
        :columns="grid.table.getAllLeafColumns()"
        :create-rule="createRule"
      />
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

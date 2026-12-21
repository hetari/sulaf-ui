<script setup lang="ts">
import { useDataGrid } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridColumnDef, DataGridProps } from "@sulaf/registry/reka/components/data-grid";
import { Progress } from "@sulaf/ui/components/ui/progress";
import { h, ref } from "vue";

const props = withDefaults(defineProps<Omit<DataGridProps, "grid">>(), {
  height: 340,
  stretchColumns: true,
});

type Task = { id: string; name: string; progress: number; points: number; done: number };

const data = ref<Task[]>(
  ["Research", "Sketches", "Build", "Review", "Launch"].map((name, i) => ({
    id: name,
    name,
    progress: 100 - i * 20,
    points: 10,
    done: 10 - i * 2,
  })),
);

const columns: DataGridColumnDef<Task>[] = [
  { accessorKey: "name", header: "Task", meta: { readOnly: true } },
  {
    accessorKey: "progress",
    header: "Progress",
    // Your own cell. The editor still follows `variant`.
    cell: ({ cell }) =>
      h(Progress, { modelValue: cell.getValue<number>(), "aria-label": "Progress" }),
    meta: { variant: "number", min: 0, max: 100 },
  },
  { accessorKey: "done", header: "Points done", meta: { variant: "number", min: 0, max: 10 } },
  {
    id: "left",
    header: "Points left",
    // A computed value has no key to write to, so it is read only.
    accessorFn: (task) => task.points - task.done,
    meta: { variant: "number" },
  },
];

const grid = useDataGrid({ data, columns, getRowId: (task) => task.id });
</script>

<template>
  <DataGrid v-bind="props" :grid="grid" aria-label="Tasks" />
</template>

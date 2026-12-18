<script setup lang="ts">
import { useDataGrid } from "@sulaf/registry/reka/components/data-grid";
import type {
  DataGridColumnDef,
  DataGridFile,
  DataGridProps,
} from "@sulaf/registry/reka/components/data-grid";
import { ref } from "vue";

const props = withDefaults(defineProps<Omit<DataGridProps, "grid">>(), {
  height: 400,
  stretchColumns: false,
});

type Project = {
  id: string;
  name: string;
  notes: string;
  status: string;
  tags: string[];
  budget: number;
  due: string;
  done: boolean;
  site: string;
  files: DataGridFile[];
};

const names = ["Atlas", "Beacon", "Comet", "Delta", "Ember", "Fjord", "Grove"];
const statuses = ["todo", "active", "review", "done"];
const tags = ["design", "web", "mobile", "data"];
const notes = [
  "Waiting on the final copy from marketing.",
  "Move the review to next week.",
  "Check the budget with finance before starting.",
  "Two screens still need a mobile layout.",
  "Ask the client which export formats they use.",
];

// Only the rows on screen are rendered, so 10,000 of them scroll well.
const data = ref<Project[]>(
  Array.from({ length: 10_000 }, (_, i) => ({
    id: String(i + 1),
    name: `${names[i % names.length]} ${i + 1}`,
    notes: notes[i % notes.length]!,
    status: statuses[(i * 3) % statuses.length]!,
    tags: [tags[i % tags.length]!, tags[(i + 1) % tags.length]!],
    budget: 1_000 + ((i * 370) % 9_000),
    due: `2027-0${(i % 9) + 1}-1${i % 10}`,
    done: i % 4 === 0,
    site: `https://example.com/${i + 1}`,
    files:
      i % 3 ? [] : [{ id: `brief-${i}`, name: "brief.pdf", size: 24_000, type: "application/pdf" }],
  })),
);

const columns: DataGridColumnDef<Project>[] = [
  { accessorKey: "name", header: "Project" },
  { accessorKey: "notes", header: "Notes", size: 220, meta: { variant: "long-text" } },
  {
    accessorKey: "status",
    header: "Status",
    size: 130,
    meta: {
      variant: "select",
      options: [
        { label: "To do", value: "todo" },
        { label: "Active", value: "active" },
        { label: "In review", value: "review" },
        { label: "Done", value: "done" },
      ],
    },
  },
  {
    accessorKey: "tags",
    header: "Tags",
    meta: {
      variant: "multi-select",
      options: [
        { label: "Design", value: "design" },
        { label: "Web", value: "web" },
        { label: "Mobile", value: "mobile" },
        { label: "Data", value: "data" },
      ],
    },
  },
  {
    accessorKey: "budget",
    header: "Budget",
    size: 130,
    meta: {
      variant: "number",
      min: 0,
      format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
    },
  },
  { accessorKey: "due", header: "Due", size: 140, meta: { variant: "date" } },
  { accessorKey: "done", header: "Done", size: 100, meta: { variant: "boolean" } },
  { accessorKey: "site", header: "Site", size: 200, meta: { variant: "url" } },
  { accessorKey: "files", header: "Files", meta: { variant: "file" } },
];

const grid = useDataGrid({
  data,
  columns,
  getRowId: (project) => project.id,
  enableSearch: true,
  initialState: { columnPinning: { start: ["name"], end: [] } },
});
</script>

<template>
  <DataGrid v-bind="props" :grid="grid" aria-label="Projects" />
</template>

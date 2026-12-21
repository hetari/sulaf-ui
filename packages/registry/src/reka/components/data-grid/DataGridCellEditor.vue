<script setup lang="ts">
import { computed } from "vue";

import { useDataGridContext } from "./context";
import DataGridDateEditor from "./DataGridDateEditor.vue";
import DataGridFileEditor from "./DataGridFileEditor.vue";
import DataGridInputEditor from "./DataGridInputEditor.vue";
import DataGridOptionsEditor from "./DataGridOptionsEditor.vue";
import DataGridTextareaEditor from "./DataGridTextareaEditor.vue";
import type { DataGridCellPartProps, DataGridMove } from "./types";
import { getMeta, getPosition, toCellKey } from "./values";

const props = defineProps<DataGridCellPartProps>();

const { grid } = useDataGridContext();

const EDITORS = {
  text: DataGridInputEditor,
  number: DataGridInputEditor,
  url: DataGridInputEditor,
  "long-text": DataGridTextareaEditor,
  select: DataGridOptionsEditor,
  "multi-select": DataGridOptionsEditor,
  date: DataGridDateEditor,
  file: DataGridFileEditor,
  // Toggles in place, so it has no editor.
  boolean: DataGridInputEditor,
};
const editor = computed(() => {
  const meta = getMeta(props.cell.column);
  return meta.editor ?? EDITORS[meta.variant ?? "text"];
});

const text = grid.editing?.text;

function onCommit(value: unknown, move?: DataGridMove) {
  const position = getPosition(props.cell);
  grid.editCell({ ...position, value });
  // This editor also saves when another cell takes over. Leave that edit open.
  if (grid.editing && toCellKey(grid.editing) === toCellKey(position)) grid.stopEditing(move);
}
</script>

<template>
  <component
    :is="editor"
    :cell="cell"
    :value="cell.getValue()"
    :text="text"
    @commit="onCommit"
    @cancel="grid.stopEditing()"
  />
</template>

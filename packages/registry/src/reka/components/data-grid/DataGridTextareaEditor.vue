<script setup lang="ts">
import { Textarea } from "@sulaf/ui/components/ui/textarea";
import { ref } from "vue";

import DataGridPopoverEditor from "./DataGridPopoverEditor.vue";
import type { DataGridEditorEmits, DataGridEditorProps } from "./types";
import { useDataGridDraft } from "./useDataGridDraft";
import { getLabel, parseDraft, toText } from "./values";

const props = defineProps<DataGridEditorProps>();
const emit = defineEmits<DataGridEditorEmits>();

const draft = ref(props.text ?? toText(props.value, props.cell.column));
const { save, cancel } = useDataGridDraft(emit, () =>
  parseDraft(draft.value, props.cell.column, props.value),
);
</script>

<template>
  <DataGridPopoverEditor
    :label="getLabel(cell.column)"
    class="w-80"
    @close="save()"
    @cancel="cancel"
  >
    <Textarea
      v-model="draft"
      :aria-label="getLabel(cell.column)"
      class="max-h-60 min-h-28 resize-none border-0 shadow-none focus-visible:ring-0"
      @keydown.ctrl.enter.prevent="save('down')"
      @keydown.meta.enter.prevent="save('down')"
      @keydown.tab.exact.prevent="save('next')"
      @keydown.shift.tab.prevent="save('previous')"
    />
  </DataGridPopoverEditor>
</template>

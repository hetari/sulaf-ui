<script setup lang="ts">
import { tryOnMounted } from "@vueuse/core";
import { computed, ref, useTemplateRef } from "vue";

import type { DataGridEditorEmits, DataGridEditorProps } from "./types";
import { useDataGridDraft } from "./useDataGridDraft";
import { getLabel, getMeta, parseDraft, toText } from "./values";

const props = defineProps<DataGridEditorProps>();
const emit = defineEmits<DataGridEditorEmits>();

const meta = computed(() => getMeta(props.cell.column));
const draft = ref(props.text ?? toText(props.value, props.cell.column));
const input = useTemplateRef("input");

const { save, cancel } = useDataGridDraft(emit, () =>
  parseDraft(draft.value, props.cell.column, props.value),
);

function onKeydown(event: KeyboardEvent) {
  event.stopPropagation();
  if (event.isComposing) return;
  if (event.key === "Escape") cancel();
  else if (event.key === "Enter") save(event.shiftKey ? "up" : "down");
  else if (event.key === "Tab") save(event.shiftKey ? "previous" : "next");
  else return;
  event.preventDefault();
}

tryOnMounted(() => {
  input.value?.focus();
  if (props.text === undefined) input.value?.select();
});
</script>

<template>
  <input
    ref="input"
    v-model="draft"
    type="text"
    :inputmode="meta.variant === 'number' ? 'decimal' : meta.variant === 'url' ? 'url' : undefined"
    :aria-label="getLabel(cell.column)"
    data-slot="data-grid-input"
    :class="[
      'bg-background ring-ring absolute inset-0 z-20 px-2 text-base ring-2 outline-none ring-inset select-text md:text-sm',
      meta.variant === 'number' && 'text-end tabular-nums',
    ]"
    @keydown="onKeydown"
    @blur="save()"
    @contextmenu.stop
  />
</template>

<script setup lang="ts">
import { tryOnMounted } from "@vueuse/core";
import { computed, useTemplateRef, watch } from "vue";

import { useDataGridContext } from "./context";
import DataGridCell from "./DataGridCell.vue";
import DataGridColumns from "./DataGridColumns.vue";
import { EASE_IN_OUT, EASE_OUT, SETTLE_MS } from "./motion";
import type { DataGridRowProps } from "./types";
import { ROW_HEIGHTS } from "./useDataGridLayout";

const props = defineProps<DataGridRowProps>();

const { grid, settling } = useDataGridContext();

const cells = computed(() => [
  ...props.row.getStartVisibleCells(),
  ...props.row.getCenterVisibleCells(),
  ...props.row.getEndVisibleCells(),
]);
const selected = computed(() => props.row.getIsSelected());

// Not a CSS transition: a sort also moves the row in the DOM, and that drops the transition.
const element = useTemplateRef("element");
watch(
  () => props.top,
  (top, from) => {
    if (!settling.value) return;
    element.value?.animate?.(
      { transform: [`translateY(${from}px)`, `translateY(${top}px)`] },
      { duration: SETTLE_MS, easing: EASE_IN_OUT },
    );
  },
  { flush: "post" },
);
// A row that a sort brings on screen fades in.
tryOnMounted(() => {
  if (!settling.value) return;
  element.value?.animate?.({ opacity: [0, 1] }, { duration: SETTLE_MS, easing: EASE_OUT });
});
</script>

<template>
  <div
    ref="element"
    role="row"
    data-slot="data-grid-row"
    :aria-rowindex="index + 2"
    :aria-selected="selected || undefined"
    :data-state="selected ? 'selected' : undefined"
    class="group/row absolute inset-x-0 top-0 flex border-b"
    :style="{ height: `${ROW_HEIGHTS[grid.rowHeight]}px`, transform: `translateY(${top}px)` }"
  >
    <DataGridColumns v-slot="{ index: column }" :columns="columns">
      <DataGridCell
        v-if="cells[column]"
        :cell="cells[column]"
        :row-index="index"
        :column-index="column"
      />
    </DataGridColumns>
  </div>
</template>

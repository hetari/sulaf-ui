<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnMounted } from "@vueuse/core";
import { computed, useTemplateRef, watch } from "vue";

import { useDataGridContext } from "./context";
import DataGridCell from "./DataGridCell.vue";
import DataGridColumns from "./DataGridColumns.vue";
import { EASE_IN_OUT, EASE_OUT, SETTLE_MS } from "./motion";
import type { DataGridRowProps } from "./types";
import { ROW_HEIGHTS } from "./useDataGridLayout";

const props = defineProps<DataGridRowProps>();

const { grid, animated, settling, reflow } = useDataGridContext();

const cells = computed(() => [
  ...props.row.getStartVisibleCells(),
  ...props.row.getCenterVisibleCells(),
  ...props.row.getEndVisibleCells(),
]);
const selected = computed(() => props.row.getIsSelected());

const height = computed(() => ROW_HEIGHTS[grid.rowHeight]);

// Not a CSS transition: a sort also moves the row in the DOM, and that drops the transition.
const element = useTemplateRef("element");
/** Grows or shrinks to a new row height, from where the row was on screen. */
function resize({ from, shift }: { from: number; shift: number }) {
  element.value?.animate?.(
    {
      transform: [`translateY(${props.index * from + shift}px)`, `translateY(${props.top}px)`],
      height: [`${from}px`, `${height.value}px`],
    },
    { duration: SETTLE_MS, easing: EASE_IN_OUT },
  );
}
watch(
  [() => props.top, height],
  ([top], [from]) => {
    if (reflow.value) return resize(reflow.value);
    if (!settling.value || top === from) return;
    element.value?.animate?.(
      { transform: [`translateY(${from}px)`, `translateY(${top}px)`] },
      { duration: SETTLE_MS, easing: EASE_IN_OUT },
    );
  },
  { flush: "post" },
);
// A row that a sort brings on screen fades in.
tryOnMounted(() => {
  if (reflow.value) return resize(reflow.value);
  if (!settling.value) return;
  element.value?.animate?.({ opacity: [0, 1] }, { duration: SETTLE_MS, easing: EASE_OUT });
});

/** Classes of one cell that depend on its row. */
function getCellClass(pinned: "start" | "end" | false) {
  return cn(
    // Above the focus ring and the resize handle of the cells that scroll under it.
    pinned && "z-20",
    // Only for pointers that hover. A selected or found cell keeps its own tint.
    !selected.value && "not-data-selected:not-data-match:group-hover/row:before:bg-foreground/4",
    animated.value &&
      "before:transition-colors before:duration-160 before:ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/row:before:duration-100",
  );
}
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
    :style="{ height: `${height}px`, transform: `translateY(${top}px)` }"
  >
    <DataGridColumns v-slot="{ index: column }" :columns="columns">
      <DataGridCell
        v-if="cells[column]"
        :cell="cells[column]"
        :row-index="index"
        :column-index="column"
        :class="getCellClass(cells[column].column.getIsPinned())"
      />
    </DataGridColumns>
  </div>
</template>

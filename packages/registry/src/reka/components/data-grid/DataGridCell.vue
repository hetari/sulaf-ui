<script setup lang="ts">
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import { FlexRender } from "@tanstack/vue-table";
import { tryOnMounted, useEventListener, useTimeoutFn } from "@vueuse/core";
import { computed, ref, useTemplateRef, watch } from "vue";

import { useDataGridContext } from "./context";
import DataGridCellEditor from "./DataGridCellEditor.vue";
import DataGridCellValue from "./DataGridCellValue.vue";
import { flashCell, popupMotion } from "./motion";
import type { DataGridCellProps } from "./types";
import { copiedCells } from "./useDataGridClipboard";
import { getColumnStyle } from "./useDataGridLayout";
import { formatValue, getPosition, getVariant, hasData, toCellKey, variantCell } from "./values";

const props = defineProps<DataGridCellProps>();

const { grid, getCellId, animated, disableAnimation } = useDataGridContext();

const element = useTemplateRef("element");

const position = computed(() => getPosition(props.cell));
const pinned = computed(() => props.cell.column.getIsPinned());
const focused = computed(() => props.cell.getIsFocused());
const selected = computed(() => props.cell.getIsSelected());
const cut = computed(() => grid.isCut(position.value));
const match = computed(() => grid.search.matchOf(position.value));
const editing = computed(
  () =>
    grid.editing?.rowId === position.value.rowId &&
    grid.editing.columnId === position.value.columnId,
);
// A column can bring its own `cell`. Others show their value by variant.
const custom = computed(() => props.cell.column.columnDef.cell !== variantCell);

/** A checkbox or a link in the cell has its own click. */
const isOnControl = (event: Event) =>
  (event.target as Element).closest("button, a, input") !== null;

function onMousedown(event: MouseEvent) {
  if (editing.value || event.button !== 0) return;
  // Keep focus on the grid when the user presses a checkbox or a link, so the keys still work.
  if (isOnControl(event)) {
    event.preventDefault();
    grid.focus();
    return;
  }
  props.cell.getSelectionStartHandler()(event);
}

function onContextmenu() {
  if (!selected.value) grid.focusCell(position.value);
}

const copies = copiedCells.get(grid.table);
watch(
  () => copies?.value,
  (keys) => {
    if (animated.value && element.value && keys?.has(toCellKey(position.value))) {
      flashCell(element.value);
    }
  },
);

// The full text, in a tooltip, only while the value is cut off.
const tip = ref("");

function showTip() {
  if (editing.value || getVariant(props.cell.column) === "boolean") return;
  const parts = element.value?.querySelectorAll("[data-fit], [data-fit] *") ?? [];
  const isCutOff = Array.from(parts).some(
    // One px of slack: line heights round up.
    (part) => part.scrollWidth > part.clientWidth || part.scrollHeight > part.clientHeight + 1,
  );
  if (isCutOff) tip.value = formatValue(props.cell.getValue(), props.cell.column, grid.locale);
}

const hover = useTimeoutFn(showTip, 500, { immediate: false });
function hideTip() {
  hover.stop();
  tip.value = "";
}
function onPointerenter(event: PointerEvent) {
  if (event.pointerType !== "touch" && !event.buttons) hover.start();
}

/** The grid keeps focus, so the keys show the tooltip of the active cell at once. */
const viewport = () => element.value?.closest<HTMLElement>("[data-slot=data-grid-viewport]");
function showTipForKeys() {
  hideTip();
  const view = viewport();
  if (focused.value && view === document.activeElement && view?.matches(":focus-visible")) {
    showTip();
  }
}
watch(focused, showTipForKeys, { flush: "post" });
// A key can scroll to a cell that was not rendered yet.
tryOnMounted(showTipForKeys);
useEventListener(() => (tip.value ? viewport() : undefined), "blur", hideTip);
watch([editing, () => props.cell.getValue()], hideTip);

// A finger has no double click: the second tap on the active cell edits it.
let wasFocused = false;
function onPointerdown() {
  wasFocused = focused.value;
  hideTip();
}
function edit(event: MouseEvent) {
  if (editing.value || isOnControl(event) || !hasData(props.cell.column)) return;
  grid.startEditing(position.value);
}
function onClick(event: MouseEvent) {
  if (wasFocused && (event as PointerEvent).pointerType === "touch") edit(event);
}

function onMouseenter(event: MouseEvent) {
  props.cell.getSelectionExtendHandler()(event);
  // Dragging over a cell that is half visible brings it into view.
  if (event.buttons === 1 && selected.value) {
    grid.view.value?.scrollTo(props.rowIndex, props.columnIndex);
  }
}
</script>

<template>
  <div
    ref="element"
    :id="getCellId(rowIndex, columnIndex)"
    role="gridcell"
    data-slot="data-grid-cell"
    :data-column="columnIndex"
    :data-focused="focused ? '' : undefined"
    :data-selected="selected ? '' : undefined"
    :data-editing="editing ? '' : undefined"
    :data-cut="cut ? '' : undefined"
    :data-match="match"
    :data-pinned="pinned || undefined"
    :aria-colindex="columnIndex + 1"
    :aria-selected="selected"
    :aria-readonly="hasData(cell.column) && !grid.canEdit(cell.column) ? true : undefined"
    :style="getColumnStyle(cell.column, columnIndex)"
    :class="
      cn(
        'bg-background relative flex shrink-0 cursor-default items-center border-e px-2',
        // A layer over the background, so a pinned cell stays solid.
        'before:pointer-events-none before:absolute before:inset-0 group-data-[state=selected]/row:before:bg-primary/5',
        selected && 'before:bg-primary/10',
        'data-[match=match]:before:bg-chart-4/25 data-[match=active]:before:bg-chart-4/50',
        'after:pointer-events-none after:absolute after:inset-0 after:z-10 data-focused:after:ring-2 data-focused:after:ring-ring/60 data-focused:after:ring-inset group-focus/grid:data-focused:after:ring-ring data-editing:after:hidden',
        // Forced colors drop the ring, which is a shadow. They draw this outline instead.
        'data-focused:outline-2 data-focused:-outline-offset-2 data-focused:outline-transparent',
        'data-cut:opacity-50',
        pinned && 'sticky z-10',
        props.class,
      )
    "
    @pointerenter="onPointerenter"
    @pointerleave="hideTip"
    @pointerdown="onPointerdown"
    @mousedown="onMousedown"
    @mouseenter="onMouseenter"
    @contextmenu="onContextmenu"
    @click="onClick"
    @dblclick="edit"
  >
    <slot>
      <DataGridCellEditor v-if="editing" :cell="cell" />
      <FlexRender v-if="custom" :cell="cell" />
      <DataGridCellValue v-else :cell="cell" />
    </slot>

    <!-- Only the cell that shows it pays for a tooltip. -->
    <TooltipProvider v-if="tip">
      <Tooltip :open="true" @update:open="(open: boolean) => open || hideTip()">
        <TooltipTrigger as-child>
          <span aria-hidden="true" class="pointer-events-none absolute inset-0" />
        </TooltipTrigger>
        <TooltipContent
          :class="
            cn(
              'max-w-80 origin-(--reka-tooltip-content-transform-origin) wrap-break-word whitespace-pre-wrap',
              popupMotion(disableAnimation),
            )
          "
        >
          {{ tip }}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  </div>
</template>

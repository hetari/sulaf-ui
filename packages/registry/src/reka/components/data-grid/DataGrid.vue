<script setup lang="ts" generic="TData extends RowData">
import { Plus } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { ScrollBar } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import type { RowData } from "@tanstack/vue-table";
import {
  refAutoReset,
  tryOnMounted,
  tryOnScopeDispose,
  useEventListener,
  usePreferredReducedMotion,
} from "@vueuse/core";
import { RovingFocusGroup, ScrollAreaCorner, ScrollAreaRoot, ScrollAreaViewport } from "reka-ui";
import { computed, toRef, useId, useTemplateRef, watch } from "vue";

import { provideDataGridContext } from "./context";
import DataGridColumnHeader from "./DataGridColumnHeader.vue";
import DataGridColumns from "./DataGridColumns.vue";
import DataGridContextMenu from "./DataGridContextMenu.vue";
import DataGridPasteDialog from "./DataGridPasteDialog.vue";
import DataGridRow from "./DataGridRow.vue";
import DataGridSearch from "./DataGridSearch.vue";
import { MAX_GLIDING_ROWS, SETTLE_MS, flashCell } from "./motion";
import type { DataGridCellPosition, DataGridInstance, DataGridProps } from "./types";
import { HEADER_HEIGHT, ROW_HEIGHTS, getColumnStyle, useDataGridLayout } from "./useDataGridLayout";
import { getPosition } from "./values";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DataGridProps<TData>>(), { height: 600 });
defineSlots<{
  /** Shown when there are no rows. */
  empty?: () => unknown;
  /** Text of the button that adds a row. */
  "add-row"?: () => unknown;
}>();

// The parts do not need the row type.
const grid = props.grid as unknown as DataGridInstance;
const { table } = grid;
const id = useId();

const root = useTemplateRef("root");
const area = useTemplateRef("area");
const viewport = computed<HTMLElement | undefined>(() => area.value?.viewportElement);

const { rows, columns, rowVirtualizer, columnWindow, style, scrollTo } = useDataGridLayout(
  grid,
  viewport,
  { height: () => props.height, stretch: () => props.stretchColumns },
);

/** One header for each column, in display order. */
const headers = computed(() => {
  const leaves = table.getHeaderGroups().at(-1)?.headers ?? [];
  return columns.value.map((column) => leaves.find((header) => header.column.id === column.id));
});

const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !props.disableAnimation && reducedMotion.value !== "reduce");

// Rows glide only just after a sort. A filter runs as you type, and a new row height has no
// glide, because the rows would overlap while their heights jump.
const reordered = refAutoReset(false, SETTLE_MS);
watch(
  () => rows.value.map((row) => row.id),
  (next, previous) => {
    if (next.length !== previous.length || next.every((rowId, i) => rowId === previous[i])) return;
    const before = new Set(previous);
    reordered.value = animated.value && next.every((rowId) => before.has(rowId));
  },
);
const virtualRows = computed(() => rowVirtualizer.value.getVirtualItems());
const settling = computed(() => reordered.value && virtualRows.value.length <= MAX_GLIDING_ROWS);

const getCellId = (rowIndex: number, columnIndex: number) => `${id}-${rowIndex}-${columnIndex}`;

/** The element id of a cell, when it is rendered. */
function findCellId({ rowId, columnId }: DataGridCellPosition) {
  const row = virtualRows.value.find((item) => rows.value[item.index]?.id === rowId);
  const { start, center, end } = columnWindow.value;
  const column = [...start, ...center, ...end].find((item) => item.id === columnId);
  return row && column && getCellId(row.index, column.index);
}

function findCell(position: DataGridCellPosition) {
  const cellId = findCellId(position);
  return cellId ? document.getElementById(cellId) : null;
}

// Focus stays on the grid and this names the active cell, so a cell that scrolls away keeps it.
const activeCell = computed(() => {
  const focused = table.getFocusedCell();
  return focused ? findCellId(getPosition(focused)) : undefined;
});

function onFocus() {
  const [row] = rows.value;
  const [column] = columns.value;
  if (!table.getFocusedCell() && row && column) table.setFocusedCell(row.id, column.id);
}

// The keys fire these events, so copy and paste need no permission. Browsers send them to the
// body when no text is selected, so listen on the window.
const hasFocus = () => viewport.value !== undefined && document.activeElement === viewport.value;

function onCopy(event: ClipboardEvent) {
  if (!hasFocus()) return;
  const text = grid.copyText();
  if (!text) return;
  event.preventDefault();
  event.clipboardData?.setData("text/plain", text);
  grid.markCopied(event.type === "cut");
}

function onPaste(event: ClipboardEvent) {
  if (!hasFocus()) return;
  event.preventDefault();
  grid.pasteText(event.clipboardData?.getData("text/plain") ?? "");
}

useEventListener(["copy", "cut"], onCopy);
useEventListener("paste", onPaste);

/** Makes a column as wide as its widest cell on screen. */
function fitColumn(columnId: string) {
  const index = columns.value.findIndex((column) => column.id === columnId);
  const cells = viewport.value?.querySelectorAll(`[data-column="${index}"] [data-fit]`) ?? [];
  // A range measures the content. A cut off element only knows its own width.
  const range = document.createRange();
  const widths = Array.from(cells, (cell) => {
    range.selectNodeContents(cell);
    return range.getBoundingClientRect().width;
  });
  const widest = Math.ceil(Math.max(0, ...widths));
  const { minSize = 0, maxSize = Infinity } = columns.value[index]?.columnDef ?? {};
  // Room for the padding, and for the icons of the header.
  const size = Math.min(maxSize, Math.max(minSize, widest + 48));
  table.setColumnSizing((sizing) => ({ ...sizing, [columnId]: size }));
}

provideDataGridContext({
  grid,
  id,
  animated,
  settling,
  disableAnimation: toRef(() => props.disableAnimation),
  getCellId,
  fitColumn,
});

tryOnMounted(() => {
  grid.view.value = {
    focus: () => viewport.value?.focus({ preventScroll: true }),
    focusSearch: () =>
      root.value?.querySelector<HTMLElement>("[data-slot=data-grid-search] input")?.focus(),
    scrollTo,
    pageSize: () =>
      Math.max(
        1,
        Math.floor(
          ((viewport.value?.clientHeight ?? 0) - HEADER_HEIGHT) / ROW_HEIGHTS[grid.rowHeight],
        ),
      ),
    press: (position) =>
      findCell(position)?.querySelector<HTMLElement>("button, a, input, [role=checkbox]")?.click(),
  };
});
const { off } = grid.onFlash((changes) => {
  if (!animated.value) return;
  for (const change of changes) {
    const cell = findCell(change);
    if (cell) flashCell(cell);
  }
});
tryOnScopeDispose(() => {
  off();
  grid.view.value = null;
});
</script>

<template>
  <div
    ref="root"
    data-slot="data-grid"
    :class="
      cn('relative flex w-full flex-col overflow-hidden rounded-2xl border text-sm', props.class)
    "
  >
    <DataGridSearch />

    <DataGridContextMenu>
      <ScrollAreaRoot
        :dir="grid.dir"
        class="relative flex min-h-0 flex-col"
        :style="{ maxHeight: `${height}px` }"
      >
        <ScrollAreaViewport
          ref="area"
          role="grid"
          aria-label="Data grid"
          v-bind="$attrs"
          :aria-rowcount="rows.length + 1"
          :aria-colcount="columns.length"
          :aria-readonly="grid.readOnly || undefined"
          aria-multiselectable="true"
          :aria-activedescendant="activeCell"
          tabindex="0"
          data-slot="data-grid-viewport"
          class="group/grid min-h-0 w-full flex-1 outline-none select-none"
          @keydown="grid.handleKeydown"
          @focus="onFocus"
        >
          <div :style="style">
            <div
              role="rowgroup"
              data-slot="data-grid-header"
              class="bg-background sticky top-0 z-20 border-b"
              @contextmenu.stop
            >
              <!-- One tab stop for all headers. The arrow keys move between them. -->
              <RovingFocusGroup as-child orientation="horizontal" :dir="grid.dir">
                <div role="row" aria-rowindex="1" class="flex h-9">
                  <DataGridColumns v-slot="{ index }" :columns="columnWindow">
                    <DataGridColumnHeader
                      v-if="headers[index]"
                      :header="headers[index]"
                      :data-column="index"
                      :aria-colindex="index + 1"
                      :style="getColumnStyle(headers[index].column, index)"
                    />
                  </DataGridColumns>
                </div>
              </RovingFocusGroup>
            </div>

            <div
              role="rowgroup"
              data-slot="data-grid-body"
              class="relative"
              :style="{ height: `${rowVirtualizer.getTotalSize()}px` }"
            >
              <DataGridRow
                v-for="item in virtualRows"
                :key="String(item.key)"
                :row="rows[item.index]!"
                :index="item.index"
                :top="item.start"
                :columns="columnWindow"
              />
            </div>
          </div>

          <div
            v-if="!rows.length"
            data-slot="data-grid-empty"
            class="text-muted-foreground sticky start-0 flex h-24 items-center justify-center text-xs"
          >
            <slot name="empty">No results.</slot>
          </div>
        </ScrollAreaViewport>
        <ScrollBar class="z-30" />
        <ScrollBar orientation="horizontal" class="z-30" />
        <ScrollAreaCorner />
      </ScrollAreaRoot>
    </DataGridContextMenu>

    <div v-if="grid.canAddRows" data-slot="data-grid-footer" class="border-t">
      <Button
        variant="ghost"
        class="text-muted-foreground h-9 w-full justify-start rounded-none focus-visible:ring-inset"
        @click="grid.createRow()"
      >
        <Plus />
        <slot name="add-row">Add row</slot>
      </Button>
    </div>

    <DataGridPasteDialog />
  </div>
</template>

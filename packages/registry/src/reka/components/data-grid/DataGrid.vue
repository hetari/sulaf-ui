<script setup lang="ts" generic="TData extends RowData">
import { Plus } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { ScrollBar } from "@sulaf/ui/components/ui/scroll-area";
import { Skeleton } from "@sulaf/ui/components/ui/skeleton";
import { cn } from "@sulaf/ui/lib/utils";
import type { RowData } from "@tanstack/vue-table";
import {
  isClient,
  refAutoReset,
  tryOnMounted,
  tryOnScopeDispose,
  useEventListener,
  usePreferredReducedMotion,
  useTimeoutFn,
} from "@vueuse/core";
import { RovingFocusGroup, ScrollAreaCorner, ScrollAreaRoot, ScrollAreaViewport } from "reka-ui";
import { computed, nextTick, ref, toRef, useId, useTemplateRef, watch } from "vue";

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
import { getPosition, getVariant, hasData } from "./values";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DataGridProps<TData>>(), { height: 600 });
defineSlots<{
  /** Shown when there are no rows. */
  empty?: () => unknown;
  /** Text of the button that adds a row. */
  "add-row"?: () => unknown;
  /** Replaces the text of the `error` prop. */
  error?: (props: { error: string }) => unknown;
}>();
const emit = defineEmits<{
  /** The user pressed Retry next to the `error` text. Load the rows again. */
  retry: [];
}>();

// The parts do not need the row type.
const grid = props.grid as unknown as DataGridInstance;
const { table } = grid;
const id = useId();

const root = useTemplateRef("root");
const area = useTemplateRef("area");
const viewport = computed<HTMLElement | undefined>(() => area.value?.viewportElement);

const {
  rows,
  columns,
  rowVirtualizer,
  columnWindow,
  style,
  scrollTo,
  edges,
  viewportWidth,
  viewportHeight,
} = useDataGridLayout(grid, viewport, {
  height: () => props.height,
  stretch: () => props.stretchColumns,
});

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

// A new row height keeps the row that you read where it is: the active one, or the first one.
const reflow = refAutoReset<{ from: number; shift: number } | null>(null, SETTLE_MS);
watch(
  () => grid.rowHeight,
  (next, previous) => {
    const element = viewport.value;
    if (!element) return;
    const from = ROW_HEIGHTS[previous];
    const to = ROW_HEIGHTS[next];
    const top = element.scrollTop;
    const room = element.clientHeight - HEADER_HEIGHT;
    const focusedId = table.getFocusedCell()?.row.id;
    const index = rows.value.findIndex((row) => row.id === focusedId);
    const onScreen = index >= 0 && index * from >= top && (index + 1) * from <= top + room;
    const target = onScreen ? top + index * (to - from) : (top / from) * to;
    const clamped = Math.min(Math.max(0, target), Math.max(0, rows.value.length * to - room));
    if (animated.value) reflow.value = { from, shift: clamped - top };
    // The body has its new height after the next render.
    void nextTick(() => (element.scrollTop = clamped));
  },
);

// Shadows show only when something is under the header or a pinned column.
const scrollTop = ref(0);
const scrollStart = ref(0);
useEventListener(
  viewport,
  "scroll",
  () => {
    scrollTop.value = viewport.value?.scrollTop ?? 0;
    // Negative in RTL.
    scrollStart.value = Math.abs(viewport.value?.scrollLeft ?? 0);
  },
  { passive: true },
);
/** Fades a shadow in over the first 12px of scroll. */
const fade = (distance: number) => Math.min(1, Math.max(0, distance / 12));
const headerShadow = computed(() => fade(scrollTop.value));
const startShadow = computed(() => fade(scrollStart.value));
const endShadow = computed(() => fade(edges.value.total - viewportWidth.value - scrollStart.value));

// The line under the header waits 300ms, so a fast load shows none, and then stays for 500ms.
const progress = ref(false);
let shownAt = 0;
const showProgress = useTimeoutFn(
  () => {
    shownAt = Date.now();
    progress.value = true;
  },
  300,
  { immediate: false },
);
const hideProgress = useTimeoutFn(
  () => (progress.value = false),
  () => Math.max(0, 500 - (Date.now() - shownAt)),
  { immediate: false },
);
watch(
  () => props.loading,
  (loading) => {
    if (!isClient) return;
    if (loading) {
      hideProgress.stop();
      if (!progress.value) showProgress.start();
    } else {
      showProgress.stop();
      if (progress.value) hideProgress.start();
    }
  },
  { immediate: true },
);

const skeletonRows = computed(() => {
  const fits = Math.floor((props.height - HEADER_HEIGHT) / ROW_HEIGHTS[grid.rowHeight]);
  return Math.min(8, Math.max(1, fits));
});
const BAR_WIDTHS = ["w-3/5", "w-4/5", "w-2/5", "w-3/4", "w-1/2"];
/** The shape of a skeleton: a box for a control, a short bar at the end for a number. */
function getSkeletonClass(rowNumber: number, columnIndex: number) {
  const column = columns.value[columnIndex]!;
  if (!hasData(column) || getVariant(column) === "boolean") return "mx-auto size-4";
  if (getVariant(column) === "number") return "ms-auto h-3 w-10";
  return cn("h-3", BAR_WIDTHS[(rowNumber + columnIndex) % BAR_WIDTHS.length]);
}

// `createRow` can be async, so a second click must not add a second row.
const adding = ref(false);
async function addRow() {
  if (adding.value) return;
  adding.value = true;
  try {
    await grid.createRow();
  } finally {
    adding.value = false;
  }
}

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
  // Room for the padding of a cell, and in the header also for its icons and the sort arrow.
  const headerRoom = columns.value[index]?.getIsSorted() ? 82 : 60;
  const widest = Math.ceil(
    Math.max(
      0,
      ...widths.map(
        (width, i) => width + (cells[i]!.closest("[role=columnheader]") ? headerRoom : 48),
      ),
    ),
  );
  const { minSize = 0, maxSize = Infinity } = columns.value[index]?.columnDef ?? {};
  const size = Math.min(maxSize, Math.max(minSize, widest));
  table.setColumnSizing((sizing) => ({ ...sizing, [columnId]: size }));
}

provideDataGridContext({
  grid,
  id,
  animated,
  settling,
  reflow,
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
      cn('relative flex w-full flex-col overflow-hidden rounded-xl border text-sm', props.class)
    "
  >
    <DataGridSearch />

    <div
      v-if="error"
      role="alert"
      data-slot="data-grid-error"
      class="flex items-center justify-between gap-2 border-b px-2 py-1.5 text-xs"
    >
      <span class="text-destructive">
        <slot name="error" :error="error">{{ error }}</slot>
      </span>
      <!-- Not `disabled`, which would drop focus while the rows load. -->
      <Button
        variant="outline"
        size="sm"
        class="aria-disabled:opacity-50"
        :aria-disabled="loading || undefined"
        @click="!loading && emit('retry')"
      >
        Retry
      </Button>
    </div>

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
          :aria-busy="loading || undefined"
          :aria-activedescendant="activeCell"
          tabindex="0"
          data-slot="data-grid-viewport"
          :class="
            cn(
              'group/grid min-h-0 w-full flex-1 overscroll-x-contain outline-none select-none',
              // With no rows there is no active cell to show where focus is.
              !rows.length &&
                'focus-visible:outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid',
            )
          "
          @keydown="grid.handleKeydown"
          @focus="onFocus"
        >
          <div :style="[style, { '--grid-height': `${viewportHeight}px` }]">
            <div
              role="rowgroup"
              data-slot="data-grid-header"
              class="bg-background after:from-foreground/8 sticky top-0 z-20 border-b after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-2 after:bg-linear-to-b after:to-transparent after:opacity-(--header-shadow)"
              :style="{ '--header-shadow': headerShadow }"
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
              <div
                v-if="progress && rows.length"
                aria-hidden="true"
                data-slot="data-grid-progress"
                :class="
                  cn('bg-primary absolute inset-x-0 -bottom-px h-0.5', animated && 'animate-pulse')
                "
              />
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

            <div v-if="loading && !rows.length" aria-hidden="true" data-slot="data-grid-skeleton">
              <div
                v-for="rowNumber in skeletonRows"
                :key="rowNumber"
                class="flex border-b"
                :style="{ height: `${ROW_HEIGHTS[grid.rowHeight]}px` }"
              >
                <DataGridColumns v-slot="{ index }" :columns="columnWindow">
                  <div
                    :class="
                      cn(
                        'bg-background flex shrink-0 items-center border-e px-2',
                        columns[index]!.getIsPinned() && 'sticky z-10',
                      )
                    "
                    :style="getColumnStyle(columns[index]!, index)"
                  >
                    <Skeleton
                      :class="cn(getSkeletonClass(rowNumber, index), !animated && 'animate-none')"
                    />
                  </div>
                </DataGridColumns>
              </div>
            </div>
          </div>

          <!-- As wide as the viewport, so the text stays in view when the columns are wider. -->
          <div
            v-if="!rows.length && !loading && !error"
            data-slot="data-grid-empty"
            class="text-muted-foreground sticky inset-s-0 flex h-24 items-center justify-center text-xs"
            :style="{ width: viewportWidth ? `${viewportWidth}px` : undefined }"
          >
            <slot name="empty">No rows to show.</slot>
          </div>
        </ScrollAreaViewport>
        <!-- The edge of the pinned columns, while other columns are under them. -->
        <div
          v-if="edges.start"
          aria-hidden="true"
          class="from-foreground/8 pointer-events-none absolute inset-y-0 z-20 w-2 bg-linear-to-r to-transparent rtl:bg-linear-to-l"
          :style="{ insetInlineStart: `${edges.start}px`, opacity: startShadow }"
        />
        <div
          v-if="edges.end"
          aria-hidden="true"
          class="from-foreground/8 pointer-events-none absolute inset-y-0 z-20 w-2 bg-linear-to-l to-transparent rtl:bg-linear-to-r"
          :style="{ insetInlineEnd: `${edges.end}px`, opacity: endShadow }"
        />
        <ScrollBar class="z-30" />
        <ScrollBar orientation="horizontal" class="z-30" />
        <ScrollAreaCorner />
      </ScrollAreaRoot>
    </DataGridContextMenu>

    <div v-if="grid.canAddRows" data-slot="data-grid-footer" class="border-t">
      <Button
        variant="ghost"
        class="text-muted-foreground h-9 w-full justify-start rounded-none focus-visible:ring-inset aria-disabled:opacity-50"
        :aria-disabled="adding || undefined"
        @click="addRow"
      >
        <Plus />
        <slot name="add-row">Add row</slot>
      </Button>
    </div>

    <DataGridPasteDialog />
  </div>
</template>

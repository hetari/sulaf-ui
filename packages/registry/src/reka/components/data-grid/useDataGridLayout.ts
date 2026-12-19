import { useVirtualizer } from "@tanstack/vue-virtual";
import { useElementSize } from "@vueuse/core";
import { computed, toValue } from "vue";
import type { MaybeRefOrGetter, Ref } from "vue";

import type {
  DataGridColumn,
  DataGridColumnWindow,
  DataGridInstance,
  DataGridRowHeight,
} from "./types";
import { getDisplayColumns } from "./values";

/** Height of the header row, in px. */
export const HEADER_HEIGHT = 36;

export const ROW_HEIGHTS: Record<DataGridRowHeight, number> = {
  short: 36,
  medium: 56,
  tall: 76,
  "extra-tall": 96,
};

/** The width of a cell, and where it sticks when its column is pinned. */
export function getColumnStyle(column: DataGridColumn, index: number) {
  const pinned = column.getIsPinned();
  const side = pinned === "end" ? "insetInlineEnd" : "insetInlineStart";
  return {
    width: `var(--column-${index})`,
    ...(pinned && { [side]: `var(--offset-${index})` }),
  };
}

type LayoutOptions = {
  height: MaybeRefOrGetter<number>;
  stretch: MaybeRefOrGetter<boolean>;
};

const sum = (sizes: readonly number[]) => sizes.reduce((total, size) => total + size, 0);

/** Sizes the columns, and works out which rows and columns are on screen. */
export function useDataGridLayout(
  grid: DataGridInstance,
  viewport: Readonly<Ref<HTMLElement | undefined>>,
  { height, stretch }: LayoutOptions,
) {
  const { table } = grid;
  const { width, height: viewportHeight } = useElementSize(viewport);

  const rows = computed(() => table.getRowsInDisplayOrder());
  const columns = computed<DataGridColumn[]>(() => getDisplayColumns(table));
  const centerFrom = computed(() => table.getStartVisibleLeafColumns().length);
  const centerTo = computed(() => centerFrom.value + table.getCenterVisibleLeafColumns().length);

  const sizes = computed(() => {
    const natural = columns.value.map((column) => column.getSize());
    const extra = width.value - sum(natural);
    if (!toValue(stretch) || extra <= 0) return natural;
    // Columns with a fixed width, such as a checkbox column, stay as they are.
    const canGrow = columns.value.map((column) => column.getCanResize());
    const flexible = sum(natural.filter((_, i) => canGrow[i]));
    return natural.map((size, i) => (canGrow[i] ? size + (extra * size) / flexible : size));
  });

  /** The width of the columns from `from` up to, but not with, `to`. */
  const widthOf = (from: number, to?: number) => sum(sizes.value.slice(from, to));

  /** What the pinned columns cover on each side, and all the columns together, in px. */
  const edges = computed(() => ({
    start: widthOf(0, centerFrom.value),
    end: widthOf(centerTo.value),
    total: sum(sizes.value),
  }));

  const rowVirtualizer = useVirtualizer(
    computed(() => {
      const list = rows.value;
      const size = ROW_HEIGHTS[grid.rowHeight];
      return {
        count: list.length,
        getScrollElement: () => viewport.value ?? null,
        estimateSize: () => size,
        getItemKey: (index: number) => list[index]?.id ?? index,
        overscan: 6,
        // The sticky header covers the top of the viewport.
        scrollPaddingEnd: HEADER_HEIGHT,
        // The server has no element to measure, so it renders what fits in `height`.
        initialRect: { width: 0, height: toValue(height) },
      };
    }),
  );

  const columnVirtualizer = useVirtualizer(
    computed(() => {
      const center = sizes.value.slice(centerFrom.value, centerTo.value);
      return {
        horizontal: true,
        isRtl: grid.dir === "rtl",
        count: center.length,
        getScrollElement: () => viewport.value ?? null,
        estimateSize: (index: number) => center[index] ?? 0,
        getItemKey: (index: number) => index,
        overscan: 2,
        // Pinned columns cover both sides of the viewport.
        scrollPaddingEnd: widthOf(0, centerFrom.value) + widthOf(centerTo.value),
        initialRect: { width: 1280, height: 0 },
      };
    }),
  );

  // As text, so a vertical scroll does not render every row again.
  const centerRange = computed(() => {
    const items = columnVirtualizer.value.getVirtualItems();
    const first = items[0]?.index ?? 0;
    return `${first}:${items.at(-1)?.index ?? first - 1}`;
  });

  const columnWindow = computed<DataGridColumnWindow>(() => {
    const [first = 0, last = -1] = centerRange.value.split(":").map(Number);
    const range = (from: number, to: number) =>
      columns.value
        .slice(from, Math.max(from, to))
        .map((column, i) => ({ id: column.id, index: from + i }));
    const from = centerFrom.value;
    return {
      start: range(0, from),
      center: range(from + first, from + last + 1),
      end: range(centerTo.value, columns.value.length),
    };
  });

  /** Widths and pinned offsets as CSS variables, so a resize does not render the cells again. */
  const style = computed(() => {
    const vars: Record<string, string> = {
      width: `${sum(sizes.value)}px`,
      minWidth: "100%",
    };
    sizes.value.forEach((size, i) => {
      vars[`--column-${i}`] = `${size}px`;
      if (i < centerFrom.value) vars[`--offset-${i}`] = `${widthOf(0, i)}px`;
      if (i >= centerTo.value) vars[`--offset-${i}`] = `${widthOf(i + 1)}px`;
    });
    const { center } = columnWindow.value;
    const first = center[0]?.index ?? centerFrom.value;
    const last = center.at(-1)?.index ?? first - 1;
    vars["--gap-start"] = `${widthOf(centerFrom.value, first)}px`;
    vars["--gap-end"] = `${widthOf(last + 1, centerTo.value)}px`;
    return vars;
  });

  function scrollTo(rowIndex: number, columnIndex: number) {
    rowVirtualizer.value.scrollToIndex(rowIndex);
    if (columnIndex >= centerFrom.value && columnIndex < centerTo.value) {
      columnVirtualizer.value.scrollToIndex(columnIndex - centerFrom.value);
    }
  }

  return {
    rows,
    columns,
    rowVirtualizer,
    columnWindow,
    style,
    scrollTo,
    edges,
    viewportWidth: width,
    viewportHeight,
  };
}

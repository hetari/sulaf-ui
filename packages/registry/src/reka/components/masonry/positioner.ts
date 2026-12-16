import { createIntervalTree } from "./interval-tree";

export type PositionerItem = {
  top: number;
  left: number;
  height: number;
  columnIndex: number;
};

export type Positioner = {
  columnCount: number;
  columnWidth: number;
  set: (index: number, height: number) => void;
  get: (index: number) => PositionerItem | undefined;
  /** Takes `[index, height, index, height, ...]` and moves the items below. */
  update: (updates: number[]) => void;
  /** Calls back for each item that crosses the vertical range `low` to `high`. */
  range: (
    low: number,
    high: number,
    onItemRender: (index: number, left: number, top: number) => void,
  ) => void;
  /** Number of items measured so far. */
  size: () => number;
  estimateHeight: (itemCount: number, defaultItemHeight: number) => number;
  shortestColumn: () => number;
};

export type PositionerOptions = {
  width: number;
  columnWidth: number;
  columnGap: number;
  rowGap: number;
  columnCount?: number;
  maxColumnCount?: number;
  linear: boolean;
};

function binarySearch(values: number[], target: number) {
  let low = 0;
  let high = values.length - 1;

  while (low <= high) {
    const middle = (low + high) >>> 1;
    const value = values[middle];
    if (value === target) return middle;
    if (value === undefined || value <= target) low = middle + 1;
    else high = middle - 1;
  }

  return -1;
}

/** Puts items in columns from their heights, and keeps the spans in an interval tree. */
export function createPositioner(options: PositionerOptions): Positioner {
  const { width, columnWidth, columnGap, rowGap, columnCount, maxColumnCount, linear } = options;

  // At least one column, and never an infinite number, whatever the size or the gap.
  const fit = Math.floor((width + columnGap) / Math.max(1, columnWidth + columnGap));
  const count = Math.max(
    1,
    Math.min(columnCount || fit || 1, maxColumnCount || Number.POSITIVE_INFINITY, 100),
  );
  // A fixed number of columns can leave no room for the gaps, so the gaps shrink.
  const gap =
    count > 1
      ? Math.min(columnGap, Math.max(0, Math.floor((width - count) / (count - 1))))
      : columnGap;
  const computedColumnWidth = Math.max(0, Math.floor((width - gap * (count - 1)) / count));

  const tree = createIntervalTree();
  const columnHeights = Array.from<number>({ length: count }).fill(0);
  const columnItems = Array.from({ length: count }, () => [] as number[]);
  const items: (PositionerItem | undefined)[] = [];

  function pickColumn(index: number, height: number) {
    if (!linear) return columnHeights.indexOf(Math.min(...columnHeights));

    // Prefer the column that keeps the reading order, unless it grows too tall.
    const preferred = index % count;
    const shortest = Math.min(...columnHeights);
    const shortestIndex = columnHeights.indexOf(shortest);
    const preferredHeight = (columnHeights[preferred] ?? 0) + height;
    return preferredHeight <= shortest + height * 2.5 ? preferred : shortestIndex;
  }

  return {
    columnCount: count,
    columnWidth: computedColumnWidth,

    set(index, height) {
      const columnIndex = pickColumn(index, height);
      const top = columnHeights[columnIndex];
      const list = columnItems[columnIndex];
      if (top === undefined || !list) return;

      columnHeights[columnIndex] = top + height + rowGap;
      list.push(index);
      items[index] = {
        left: columnIndex * (computedColumnWidth + gap),
        top,
        height,
        columnIndex,
      };
      tree.insert(top, top + height, index);
    },

    get: (index) => items[index],

    update(updates) {
      // The first changed item of each column. Items below it move.
      const changed: (number | undefined)[] = Array.from({ length: count });

      for (let i = 0; i < updates.length - 1; i += 2) {
        const index = updates[i]!;
        const item = items[index];
        if (!item) continue;

        item.height = updates[i + 1]!;
        tree.remove(index);
        tree.insert(item.top, item.top + item.height, index);
        const first = changed[item.columnIndex];
        changed[item.columnIndex] = first === undefined ? index : Math.min(index, first);
      }

      changed.forEach((first, column) => {
        const list = columnItems[column];
        if (first === undefined || !list) return;

        const start = binarySearch(list, first);
        const startItem = start === -1 ? undefined : items[list[start]!];
        if (!startItem) return;

        columnHeights[column] = startItem.top + startItem.height + rowGap;

        for (let j = start + 1; j < list.length; j++) {
          const index = list[j]!;
          const item = items[index];
          if (!item) continue;

          item.top = columnHeights[column]!;
          columnHeights[column] = item.top + item.height + rowGap;
          tree.remove(index);
          tree.insert(item.top, item.top + item.height, index);
        }
      });
    },

    range: (low, high, onItemRender) =>
      tree.search(low, high, (index, top) => {
        const item = items[index];
        if (item) onItemRender(index, item.left, top);
      }),

    size: () => tree.size,

    estimateHeight(itemCount, defaultItemHeight) {
      const tallest = Math.max(0, ...columnHeights);
      return itemCount === tree.size
        ? tallest
        : tallest + Math.ceil((itemCount - tree.size) / count) * defaultItemHeight;
    },

    shortestColumn: () => Math.min(...columnHeights),
  };
}

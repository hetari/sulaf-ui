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
    onItem: (index: number, left: number, top: number) => void,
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

/** Puts items in columns from their heights. */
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

  const columnHeights = Array.from<number>({ length: count }).fill(0);
  // The item indexes of each column. They grow from the top down, so each list is sorted.
  const columnItems = Array.from({ length: count }, () => [] as number[]);
  const items: (PositionerItem | undefined)[] = [];
  let size = 0;

  function pickColumn(index: number, height: number) {
    const shortest = Math.min(...columnHeights);
    const shortestIndex = columnHeights.indexOf(shortest);
    if (!linear) return shortestIndex;

    // Prefer the column that keeps the reading order, unless it grows too tall.
    const preferred = index % count;
    const preferredHeight = (columnHeights[preferred] ?? 0) + height;
    return preferredHeight <= shortest + height * 2.5 ? preferred : shortestIndex;
  }

  /** The place in `list` of the first item for which `isAfter` is true. */
  function findFirst(list: number[], isAfter: (item: PositionerItem) => boolean) {
    let low = 0;
    let high = list.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (isAfter(items[list[middle]!]!)) high = middle;
      else low = middle + 1;
    }
    return low;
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
      size++;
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
        const first = changed[item.columnIndex];
        changed[item.columnIndex] = first === undefined ? index : Math.min(index, first);
      }

      changed.forEach((first, column) => {
        const list = columnItems[column];
        if (first === undefined || !list) return;

        // The first item keeps its top, and each item after it follows the one above.
        const start = list.indexOf(first);
        let top = items[list[start]!]!.top;
        for (let i = start; i < list.length; i++) {
          const item = items[list[i]!]!;
          item.top = top;
          top += item.height + rowGap;
        }
        columnHeights[column] = top;
      });
    },

    range(low, high, onItem) {
      for (const list of columnItems) {
        // Start at the first item that ends at or after `low`, and stop past `high`.
        for (
          let i = findFirst(list, (item) => item.top + item.height >= low);
          i < list.length;
          i++
        ) {
          const item = items[list[i]!]!;
          if (item.top > high) break;
          onItem(list[i]!, item.left, item.top);
        }
      }
    },

    size: () => size,

    estimateHeight(itemCount, defaultItemHeight) {
      const tallest = Math.max(0, ...columnHeights);
      return itemCount === size
        ? tallest
        : tallest + Math.ceil((itemCount - size) / count) * defaultItemHeight;
    },

    shortestColumn: () => Math.min(...columnHeights),
  };
}

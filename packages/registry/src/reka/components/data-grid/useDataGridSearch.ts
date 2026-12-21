import { refDebounced } from "@vueuse/core";
import { computed, reactive, ref, watch } from "vue";
import type { Ref } from "vue";

import type { DataGridCellPosition, DataGridSearchState, DataGridTable } from "./types";
import { formatValue, getDisplayColumns, getPosition, hasData, toCellKey } from "./values";

/** Finds cells by the text they show, and steps through them. */
export function useDataGridSearch(
  table: DataGridTable,
  locale: Readonly<Ref<string>>,
  goTo: (position: DataGridCellPosition) => void,
): DataGridSearchState {
  const query = ref("");
  const isOpen = ref(false);
  // Closing the search also clears it.
  const open = computed({
    get: () => isOpen.value,
    set: (value) => {
      isOpen.value = value;
      if (!value) query.value = "";
    },
  });
  // Searching every cell on each key press would make typing lag.
  const settled = refDebounced(query, 120);
  const index = ref(0);

  const matches = computed<DataGridCellPosition[]>(() => {
    const text = settled.value.trim().toLowerCase();
    if (!open.value || !text) return [];
    const columns = getDisplayColumns(table).filter(hasData);
    return table
      .getRowsInDisplayOrder()
      .flatMap((row) =>
        columns
          .filter((column) =>
            formatValue(row.getValue(column.id), column, locale.value).toLowerCase().includes(text),
          )
          .map((column) => getPosition({ row, column })),
      );
  });
  const keys = computed(() => new Set(matches.value.map(toCellKey)));
  const activeKey = computed(() => {
    const active = matches.value[index.value];
    return active && toCellKey(active);
  });

  function go(next: number) {
    const total = matches.value.length;
    if (!total) return;
    index.value = (next + total) % total;
    goTo(matches.value[index.value]!);
  }

  watch(settled, () => go(0));
  // An edit can take away the last match.
  watch(
    () => matches.value.length,
    (total) => (index.value = Math.min(index.value, Math.max(0, total - 1))),
  );

  // Not returned at once: the return type would stop TypeScript from unwrapping the refs.
  const search = reactive({
    open,
    query,
    matches,
    index,
    next: () => go(index.value + 1),
    previous: () => go(index.value - 1),
    matchOf(position: DataGridCellPosition) {
      if (!keys.value.size) return undefined;
      const key = toCellKey(position);
      if (key === activeKey.value) return "active";
      return keys.value.has(key) ? "match" : undefined;
    },
  });
  return search;
}

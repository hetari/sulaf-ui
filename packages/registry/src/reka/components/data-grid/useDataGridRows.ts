import type { RowData } from "@tanstack/vue-table";
import { computed, isReadonly, isRef, shallowRef, toRaw, toValue, watch } from "vue";
import type { Ref } from "vue";

import type {
  DataGridAddRowsOptions,
  DataGridCellChange,
  DataGridCellUpdate,
  DataGridChangeReason,
  UseDataGridOptions,
} from "./types";
import { getValue, isSame, setValue } from "./values";

type RowEntry<TData> = { id: string; index: number; row: TData };

/** One step of the history. It holds what changed, so it never undoes a change from outside. */
export type DataGridPatch<TData> = {
  changes: DataGridCellChange[];
  added: RowEntry<TData>[];
  removed: RowEntry<TData>[];
};

type RowsOptions<TData extends RowData> = Pick<
  UseDataGridOptions<TData>,
  "data" | "getRowId" | "onDataChange" | "maxHistory"
> & {
  /** The path that a column writes to, or `undefined` when it cannot write. */
  getPath: (columnId: string) => string | undefined;
};

/** Owns the rows: every change goes through `apply`, which also records it for undo. */
export function useDataGridRows<TData extends RowData>(options: RowsOptions<TData>) {
  const { data, maxHistory = 100, getPath } = options;
  const getRowId = options.getRowId ?? ((_row: TData, index: number) => String(index));

  // A copy, so `push` on your array shows up as a new list here.
  const read = () => Array.from(toValue(data), (row) => toRaw(row));
  const rows = shallowRef(read()) as Ref<TData[]>;

  watch(read, (next) => {
    // The grid wrote this list itself.
    if (!isSame(next, rows.value)) rows.value = next;
  });

  const indexRows = (list: readonly TData[]) =>
    new Map(list.map((row, index) => [getRowId(row, index), index]));
  const indexes = computed(() => indexRows(rows.value));
  const getRow = (rowId: string) => rows.value[indexes.value.get(rowId) ?? -1];

  const past = shallowRef<DataGridPatch<TData>[]>([]);
  const future = shallowRef<DataGridPatch<TData>[]>([]);

  function apply(patch: DataGridPatch<TData>, reason: DataGridChangeReason) {
    const next = [...rows.value];
    for (const { index, row } of patch.added) next.splice(index, 0, row);

    const moved = patch.added.length ? indexRows(next) : indexes.value;
    for (const { rowId, columnId, newValue } of patch.changes) {
      const index = moved.get(rowId);
      const path = getPath(columnId);
      if (index !== undefined && path) next[index] = setValue(next[index]!, path, newValue);
    }

    const removed = new Set(patch.removed.map((entry) => entry.id));
    rows.value = removed.size ? next.filter((row, i) => !removed.has(getRowId(row, i))) : next;

    if (isRef(data) && !isReadonly(data)) (data as Ref<readonly TData[]>).value = rows.value;
    options.onDataChange?.(rows.value, {
      reason,
      changes: patch.changes,
      addedRows: patch.added.map((entry) => entry.row),
      removedRows: patch.removed.map((entry) => entry.row),
    });
  }

  /** Applies a patch and records it. Returns false when nothing changes. */
  function commit(
    patch: Partial<DataGridPatch<TData>>,
    reason: DataGridChangeReason,
    history = true,
  ): boolean {
    const full = { changes: [], added: [], removed: [], ...patch };
    if (!full.changes.length && !full.added.length && !full.removed.length) return false;
    apply(full, reason);
    if (history && maxHistory > 0) {
      past.value = [...past.value, full].slice(-maxHistory);
      future.value = [];
    }
    return true;
  }

  /** Leaves out values that stay the same and columns that cannot write. */
  function toChanges(
    updates: readonly DataGridCellUpdate[],
    added: readonly RowEntry<TData>[] = [],
  ) {
    const newRows = new Map(added.map((entry) => [entry.id, entry.row]));
    return updates.flatMap(({ rowId, columnId, value }): DataGridCellChange[] => {
      const row = getRow(rowId) ?? newRows.get(rowId);
      const path = getPath(columnId);
      if (!row || !path) return [];
      const previousValue = getValue(row, path);
      return isSame(previousValue, value)
        ? []
        : [{ rowId, columnId, previousValue, newValue: value }];
    });
  }

  function toAdded(newRows: readonly TData[], { afterRowId }: DataGridAddRowsOptions = {}) {
    const after = afterRowId === undefined ? undefined : indexes.value.get(afterRowId);
    const start = after === undefined ? rows.value.length : after + 1;
    return newRows.map((row, i) => ({ id: getRowId(row, start + i), index: start + i, row }));
  }

  const toRemoved = (rowIds: readonly string[]) =>
    rowIds
      .flatMap((id): RowEntry<TData>[] => {
        const index = indexes.value.get(id);
        return index === undefined ? [] : [{ id, index, row: rows.value[index]! }];
      })
      .sort((a, b) => a.index - b.index);

  const invert = ({ changes, added, removed }: DataGridPatch<TData>): DataGridPatch<TData> => ({
    changes: changes
      .map(({ previousValue, newValue, ...cell }) => ({
        ...cell,
        previousValue: newValue,
        newValue: previousValue,
      }))
      .reverse(),
    added: removed,
    removed: added,
  });

  /** Undoes or redoes one step, and returns what it applied. */
  function travel(reason: "undo" | "redo") {
    const [from, to] = reason === "undo" ? [past, future] : [future, past];
    const patch = from.value.at(-1);
    if (!patch) return;
    from.value = from.value.slice(0, -1);
    to.value = [...to.value, patch];
    const applied = reason === "undo" ? invert(patch) : patch;
    apply(applied, reason);
    return applied;
  }

  return {
    rows,
    getRowId,
    commit,
    toChanges,
    toAdded,
    toRemoved,
    travel,
    canUndo: computed(() => past.value.length > 0),
    canRedo: computed(() => future.value.length > 0),
    clearHistory: () => {
      past.value = [];
      future.value = [];
    },
  };
}

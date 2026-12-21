import { useTable } from "@tanstack/vue-table";
import type { RowData } from "@tanstack/vue-table";
import { createEventHook, useLiveAnnouncer } from "@vueuse/core";
import { useDirection, useLocale } from "reka-ui";
import { computed, nextTick, ref, shallowRef, toValue, unref, watch } from "vue";

import { dataGridFeatures } from "./features";
import { dataGridFilterFn } from "./filters";
import { defaultMessages } from "./messages";
import type {
  DataGridAddRowsOptions,
  DataGridCellChange,
  DataGridCellPosition,
  DataGridCellUpdate,
  DataGridColumn,
  DataGridInstance,
  DataGridMove,
  DataGridRowHeight,
  DataGridTable,
  DataGridView,
  UseDataGridOptions,
} from "./types";
import { useDataGridClipboard } from "./useDataGridClipboard";
import { useDataGridKeyboard } from "./useDataGridKeyboard";
import { useDataGridRows } from "./useDataGridRows";
import { useDataGridSearch } from "./useDataGridSearch";
import {
  formatValue,
  getAccessorKey,
  getEmptyValue,
  getLabel,
  getMeta,
  getPosition,
  getVariant,
  hasData,
  variantCell,
} from "./values";

/** How many rows and columns each move goes. */
const STEPS: Record<DataGridMove, [rows: number, columns: number]> = {
  up: [-1, 0],
  down: [1, 0],
  next: [0, 1],
  previous: [0, -1],
};

/** The state of one grid. Call it in `setup`, and pass the result to `DataGrid`. */
export function useDataGrid<TData extends RowData>(
  options: UseDataGridOptions<TData>,
): DataGridInstance<TData> {
  const dir = useDirection();
  const locale = useLocale();
  const { polite } = useLiveAnnouncer();
  const messages = computed(() => ({ ...defaultMessages, ...unref(options.messages) }));
  const say = (message: string) => message && polite(message);

  const readOnly = computed(() => toValue(options.readOnly) ?? false);
  const rowHeight = ref<DataGridRowHeight>(options.rowHeight ?? "short");
  const view = shallowRef<DataGridView | null>(null);
  const editing = shallowRef<(DataGridCellPosition & { text?: string }) | null>(null);
  const flash = createEventHook<readonly DataGridCellChange[]>();
  // The changed cells are in the DOM after the next render.
  const flashNext = (changes: readonly DataGridCellChange[]) =>
    void nextTick(() => flash.trigger(changes));

  const store = useDataGridRows<TData>({
    ...options,
    getPath: (columnId) => {
      const column = table.getColumn(columnId);
      return column && getAccessorKey(column);
    },
  });

  const typedTable: DataGridTable<TData> = useTable({
    columnResizeMode: "onChange",
    enableMultiSort: true,
    ...options.tableOptions,
    features: dataGridFeatures,
    data: store.rows,
    columns: computed(() => [...toValue(options.columns)]),
    getRowId: (row: TData, index: number) => store.getRowId(row, index),
    initialState: options.initialState,
    columnResizeDirection: dir,
    // An edit gives the table new rows. The selection must survive it.
    autoResetCellSelection: false,
    defaultColumn: {
      size: 160,
      minSize: 64,
      maxSize: 800,
      filterFn: dataGridFilterFn,
      cell: variantCell,
      ...options.tableOptions?.defaultColumn,
    },
  } as Parameters<typeof useTable<typeof dataGridFeatures, TData>>[0]);
  // Parts do not know the row type.
  const table = typedTable as DataGridTable;

  const canEdit = (column: DataGridColumn) =>
    !readOnly.value && !getMeta(column).readOnly && getAccessorKey(column) !== undefined;

  const getGrid = () => grid as DataGridInstance;
  const keyboard = useDataGridKeyboard(getGrid);

  const clipboard = useDataGridClipboard<TData>({
    table,
    store,
    createRow: options.createRow,
    canEdit,
    canPaste: () => grid.canPaste,
    onCopied: (count, cut) => say(cut ? messages.value.cut(count) : messages.value.copied(count)),
    onPasted: (changes, count, skipped) => {
      say(messages.value.pasted(count, skipped));
      flashNext(changes);
    },
    onBlocked: () => say(messages.value.clipboardBlocked()),
  });

  function focusCell(position: DataGridCellPosition) {
    table.setFocusedCell(position.rowId, position.columnId);
    const place = keyboard.getPlace();
    if (place) view.value?.scrollTo(place.row, place.column);
  }

  const search = useDataGridSearch(table, locale, focusCell);

  function startEditing(position: DataGridCellPosition, text?: string) {
    const column = table.getColumn(position.columnId);
    if (!column) return;
    // A column of controls has nothing to edit, so press the control.
    if (!hasData(column)) return view.value?.press(position);
    if (!canEdit(column)) return;
    focusCell(position);
    if (getVariant(column) === "boolean" && !getMeta(column).editor) {
      if (text !== undefined) return;
      const value = table.getCoreRowModel().rowsById[position.rowId]?.getValue(position.columnId);
      return editCell({ ...position, value: value !== true });
    }
    editing.value = { ...position, text };
  }

  function stopEditing(move?: DataGridMove) {
    if (!editing.value) return;
    // After a blur nothing has focus yet. Do not take it from what the user pressed.
    const isBlur = document.activeElement === document.body;
    editing.value = null;
    if (!isBlur) view.value?.focus();
    const place = move && keyboard.getPlace();
    if (!place) return;
    const [rows, columns] = STEPS[move];
    keyboard.moveTo(place.row + rows, place.column + columns);
  }

  function editCell(update: DataGridCellUpdate) {
    if (!store.commit({ changes: store.toChanges([update]) }, "edit")) return;
    const column = table.getColumn(update.columnId);
    if (!column) return;
    say(messages.value.edited(getLabel(column), formatValue(update.value, column, locale.value)));
  }

  function clear() {
    const cells = clipboard.selectedCells().filter(({ column }) => canEdit(column));
    const changes = store.toChanges(
      cells.map((cell) => ({ ...getPosition(cell), value: getEmptyValue(cell.column) })),
    );
    if (store.commit({ changes }, "clear")) say(messages.value.cleared(changes.length));
  }

  function deleteRows(rowIds: readonly string[]) {
    const place = keyboard.getPlace();
    const removed = store.toRemoved(rowIds);
    if (!store.commit({ removed }, "delete-rows")) return;
    table.setRowSelection((selection) =>
      Object.fromEntries(Object.entries(selection).filter(([id]) => !rowIds.includes(id))),
    );
    say(messages.value.rowsDeleted(removed.length));
    // Stay at the same place, now that the rows below moved up.
    if (place) void nextTick(() => keyboard.moveTo(place.row, place.column));
  }

  function addRows(rows: readonly TData[], addOptions?: DataGridAddRowsOptions) {
    const added = store.toAdded(rows, addOptions);
    if (store.commit({ added }, "add-rows")) say(messages.value.rowsAdded(added.length));
    return added.map((entry) => entry.id);
  }

  async function createRow(afterRowId?: string) {
    if (!grid.canAddRows) return;
    const row = await options.createRow?.(
      afterRowId === undefined ? { reason: "add-row" } : { reason: "insert-below", afterRowId },
    );
    if (!row) return;
    const [rowId] = addRows([row], { afterRowId });
    await nextTick();
    const columnId =
      table.atoms.cellSelection.get().at(-1)?.anchorColumnId ??
      table.getVisibleLeafColumns().find(canEdit)?.id;
    if (!rowId || !columnId) return;
    focusCell({ rowId, columnId });
    view.value?.focus();
  }

  function deleteSelectedRows() {
    const selected = table.getSelectedRowIds();
    deleteRows(selected.length ? selected : table.getCellSelectionRowIds());
  }

  function travel(step: "undo" | "redo") {
    const patch = store.travel(step);
    if (!patch) return;
    say(step === "undo" ? messages.value.undone() : messages.value.redone());
    // The undo of a paste can take away the rows that it added. Those have no cell to go to.
    const removed = new Set(patch.removed.map((entry) => entry.id));
    const first = patch.changes.find(({ rowId }) => !removed.has(rowId));
    if (first) focusCell(first);
    flashNext(patch.changes);
  }

  watch(
    () => table.atoms.sorting.get(),
    (sorting) => {
      const sorts = sorting.flatMap(({ id, desc }) => {
        const column = table.getColumn(id);
        return column ? [{ label: getLabel(column), desc }] : [];
      });
      say(messages.value.sorted(sorts.map(({ label }) => label).join(", "), sorts));
    },
  );

  // Getters, so `grid.canUndo` reads well in a template and stays reactive.
  const grid: DataGridInstance<TData> = {
    table: typedTable,
    view,
    search,
    get readOnly() {
      return readOnly.value;
    },
    get locale() {
      return locale.value;
    },
    get dir() {
      return dir.value;
    },
    get rowHeight() {
      return rowHeight.value;
    },
    set rowHeight(value) {
      rowHeight.value = value;
    },
    get canAddRows() {
      return !readOnly.value && options.createRow !== undefined;
    },
    get canDeleteRows() {
      return !readOnly.value && (toValue(options.enableRowDeletion) ?? false);
    },
    get canPaste() {
      return !readOnly.value && (toValue(options.enablePaste) ?? true);
    },
    get canSearch() {
      return toValue(options.enableSearch) ?? false;
    },

    get editing() {
      return editing.value;
    },
    canEdit,
    startEditing,
    stopEditing,
    editCell,

    updateCells(updates, { history = true } = {}) {
      const changes = store.toChanges([updates].flat());
      if (store.commit({ changes }, "update-cells", history)) flashNext(changes);
    },
    addRows,
    deleteRows,
    createRow,
    deleteSelectedRows,

    get canUndo() {
      return !readOnly.value && store.canUndo.value;
    },
    get canRedo() {
      return !readOnly.value && store.canRedo.value;
    },
    undo: () => grid.canUndo && travel("undo"),
    redo: () => grid.canRedo && travel("redo"),
    clearHistory: store.clearHistory,

    copyText: clipboard.copyText,
    copy: clipboard.copy,
    cut: clipboard.cut,
    paste: clipboard.paste,
    clear,
    markCopied: clipboard.markCopied,
    pasteText: clipboard.pasteText,
    isCut: clipboard.isCut,
    get pasteRequest() {
      return clipboard.request.value;
    },
    answerPaste: clipboard.answerPaste,

    focusCell,
    focus: () => view.value?.focus(),
    handleKeydown: keyboard.handleKeydown,
    onFlash: flash.on,
    uploadFiles: options.uploadFiles,
    deleteFiles: options.deleteFiles,
  };
  return grid;
}

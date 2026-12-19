import type { RowData } from "@tanstack/vue-table";
import { shallowRef } from "vue";
import type { ShallowRef } from "vue";

import { parseTsv, toTsv } from "./clipboard";
import type {
  DataGridCellChange,
  DataGridCellPosition,
  DataGridCellUpdate,
  DataGridColumn,
  DataGridPasteRequest,
  DataGridTable,
  UseDataGridOptions,
} from "./types";
import type { useDataGridRows } from "./useDataGridRows";
import {
  getDisplayColumns,
  getEmptyValue,
  getPosition,
  hasData,
  parseText,
  toCellKey,
  toText,
} from "./values";

type ClipboardOptions<TData extends RowData> = {
  table: DataGridTable;
  store: ReturnType<typeof useDataGridRows<TData>>;
  createRow: UseDataGridOptions<TData>["createRow"];
  canEdit: (column: DataGridColumn) => boolean;
  canPaste: () => boolean;
  onCopied: (count: number, cut: boolean) => void;
  onPasted: (changes: readonly DataGridCellChange[], count: number, skipped: number) => void;
  onBlocked: () => void;
};

/** The keys of the cells of the last copy, by table. Each cell reads it to flash. */
export const copiedCells = new WeakMap<DataGridTable, ShallowRef<ReadonlySet<string>>>();

/** Copy, cut and paste for the selected cells, in the format that spreadsheets use. */
export function useDataGridClipboard<TData extends RowData>(options: ClipboardOptions<TData>) {
  const { table, store, createRow, canEdit, canPaste } = options;

  const cutCells = shallowRef<readonly DataGridCellPosition[]>([]);
  let cutText = "";
  const request = shallowRef<DataGridPasteRequest | null>(null);
  // A new set for each copy, so the same cells flash again.
  const copied = shallowRef<ReadonlySet<string>>(new Set());
  copiedCells.set(table, copied);

  /** The selected cells that hold data, one list for each row. */
  function selectedRows() {
    const rows = table.getRowsInDisplayOrder();
    const columns = getDisplayColumns(table);
    return table
      .getCellSelectionBounds()
      .flatMap((area) =>
        rows.slice(area.minRowIndex, area.maxRowIndex + 1).map((row) =>
          columns
            .slice(area.minColumnIndex, area.maxColumnIndex + 1)
            .filter(hasData)
            .map((column) => ({ row, column })),
        ),
      )
      .filter((cells) => cells.length);
  }
  const selectedCells = () => selectedRows().flat();

  const copyText = () =>
    toTsv(
      selectedRows().map((cells) =>
        cells.map(({ row, column }) => toText(row.getValue(column.id), column)),
      ),
    );

  function markCopied(cut: boolean) {
    const cells = selectedCells();
    cutCells.value = cut ? cells.filter(({ column }) => canEdit(column)).map(getPosition) : [];
    cutText = cut ? copyText() : "";
    copied.value = new Set(cells.map((cell) => toCellKey(getPosition(cell))));
    // A cut of read only cells is only a copy.
    if (cells.length) options.onCopied(cells.length, cutCells.value.length > 0);
  }

  async function write(cut: boolean) {
    const text = copyText();
    if (!text) return;
    await navigator.clipboard.writeText(text);
    markCopied(cut);
  }

  function pasteText(text: string) {
    const area = table.getCellSelectionBounds()[0];
    if (!canPaste() || !text || !area) return;
    const rowsNeeded =
      area.minRowIndex + parseTsv(text).length - table.getRowsInDisplayOrder().length;
    if (rowsNeeded > 0 && createRow) request.value = { text, rowsNeeded };
    else insert(text, []);
  }

  /** Adds the rows, pastes only what fits, or cancels with `null`. */
  async function answerPaste(addRows: boolean | null) {
    const pending = request.value;
    request.value = null;
    if (!pending || addRows === null) return;
    const newRows: TData[] = [];
    const count = addRows ? pending.rowsNeeded : 0;
    for (let i = 0; i < count; i++) {
      // One at a time, so rows that a server creates keep their order.
      // oxlint-disable-next-line no-await-in-loop
      const row = await createRow?.({ reason: "paste" });
      if (row) newRows.push(row);
    }
    insert(pending.text, newRows);
  }

  function insert(text: string, newRows: readonly TData[]) {
    const area = table.getCellSelectionBounds()[0];
    if (!area) return;
    const added = store.toAdded(newRows);
    const current = table.getRowsInDisplayOrder();
    const rowIds = [...current.map((row) => row.id), ...added.map((entry) => entry.id)];
    const columns = getDisplayColumns(table);

    let cells = parseTsv(text);
    const [first = []] = cells;
    const height = area.maxRowIndex - area.minRowIndex + 1;
    const width = columns
      .slice(area.minColumnIndex, area.maxColumnIndex + 1)
      .filter(hasData).length;
    // One copied cell fills the whole selection.
    if (cells.length === 1 && first.length === 1 && height * width > 1) {
      cells = Array.from({ length: height }, () => Array.from({ length: width }, () => first[0]!));
    }

    // Controls, such as a checkbox column, take no text.
    const targets = columns.slice(area.minColumnIndex).filter(hasData);
    const updates: DataGridCellUpdate[] = [];
    let skipped = 0;
    cells.forEach((line, rowOffset) => {
      const rowId = rowIds[area.minRowIndex + rowOffset];
      line.forEach((value, columnOffset) => {
        const column = targets[columnOffset];
        if (!rowId || !column || !canEdit(column)) return void skipped++;
        const previous = current[area.minRowIndex + rowOffset]?.getValue(column.id);
        const parsed = parseText(value, column, previous);
        if (parsed === undefined) skipped++;
        else updates.push({ rowId, columnId: column.id, value: parsed });
      });
    });

    // Moving: empty the cells that were cut, except where the paste lands. The text can come from
    // another app by now, and then the cut cells keep their values.
    const isMove = toTsv(parseTsv(text)) === toTsv(parseTsv(cutText));
    const pasted = new Set(updates.map(toCellKey));
    const emptied = (isMove ? cutCells.value : []).flatMap((cell): DataGridCellUpdate[] => {
      const column = columns.find(({ id }) => id === cell.columnId);
      if (!column || pasted.has(toCellKey(cell))) return [];
      return [{ ...cell, value: getEmptyValue(column) }];
    });
    cutCells.value = [];

    const changes = store.toChanges([...emptied, ...updates], added);
    store.commit({ changes, added }, "paste");
    options.onPasted(changes, updates.length, skipped);

    const last = targets[Math.min(cells[0]?.length ?? 0, targets.length) - 1];
    const lastRowId = rowIds[Math.min(area.minRowIndex + cells.length, rowIds.length) - 1];
    const anchor = targets[0];
    const anchorRowId = rowIds[area.minRowIndex];
    if (last && lastRowId && anchor && anchorRowId) {
      table.selectCellRange({
        anchorRowId,
        anchorColumnId: anchor.id,
        focusRowId: lastRowId,
        focusColumnId: last.id,
      });
    }
  }

  // Browsers can block the clipboard for a menu. The keys always work.
  const guard = (action: () => Promise<void>) => async () => {
    try {
      await action();
    } catch {
      options.onBlocked();
    }
  };

  const isCut = ({ rowId, columnId }: DataGridCellPosition) =>
    cutCells.value.some((cell) => cell.rowId === rowId && cell.columnId === columnId);

  return {
    request,
    isCut,
    selectedCells,
    copyText,
    markCopied,
    copy: guard(() => write(false)),
    cut: guard(() => write(true)),
    paste: guard(async () => pasteText(await navigator.clipboard.readText())),
    pasteText,
    answerPaste,
  };
}

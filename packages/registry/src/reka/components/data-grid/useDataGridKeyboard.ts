import { nextTick } from "vue";

import type { DataGridInstance } from "./types";
import { getDisplayColumns, getPosition, getVariant, hasData } from "./values";

const isMod = (event: KeyboardEvent) => event.ctrlKey || event.metaKey;

/**
 * The keys of the grid, after the WAI-ARIA grid pattern. `Tab` leaves the grid, so nobody gets
 * stuck in it. While you edit, `Tab` saves and moves to the next cell.
 */
export function useDataGridKeyboard(getGrid: () => DataGridInstance) {
  /** Moves the active cell, or with `extend` the far corner of the selection. */
  function moveTo(rowIndex: number, columnIndex: number, extend = false) {
    const { table, view } = getGrid();
    const rows = table.getRowsInDisplayOrder();
    const columns = getDisplayColumns(table);
    const rowAt = Math.min(rows.length - 1, Math.max(0, rowIndex));
    const columnAt = Math.min(columns.length - 1, Math.max(0, columnIndex));
    const row = rows[rowAt];
    const column = columns[columnAt];
    if (!row || !column) return;

    if (extend) {
      table.setCellSelection((ranges) => {
        const active = ranges.at(-1);
        if (!active) return ranges;
        return [
          ...ranges.slice(0, -1),
          { ...active, focusRowId: row.id, focusColumnId: column.id },
        ];
      });
    } else table.setFocusedCell(row.id, column.id);
    view.value?.scrollTo(rowAt, columnAt);
  }

  /** Where the active cell is, or where the far corner is when you extend. */
  function getPlace(extend = false) {
    const { table } = getGrid();
    const range = table.atoms.cellSelection.get().at(-1);
    if (!range) return;
    const rowId = extend ? range.focusRowId : range.anchorRowId;
    const columnId = extend ? range.focusColumnId : range.anchorColumnId;
    const row = table.getRowsInDisplayOrder().findIndex((item) => item.id === rowId);
    const column = getDisplayColumns(table).findIndex((item) => item.id === columnId);
    return row < 0 || column < 0 ? undefined : { row, column };
  }

  /** The row and column that a movement key goes to, or `undefined` for any other key. */
  function getTarget(event: KeyboardEvent): [number, number] | undefined {
    const grid = getGrid();
    const { row, column } = getPlace(event.shiftKey) ?? { row: 0, column: 0 };
    const toEdge = isMod(event);
    const page = grid.view.value?.pageSize() ?? 10;
    const forward = grid.dir === "rtl" ? "ArrowLeft" : "ArrowRight";

    switch (event.key) {
      case "ArrowUp":
        return [toEdge ? 0 : row - 1, column];
      case "ArrowDown":
        return [toEdge ? Infinity : row + 1, column];
      case "ArrowLeft":
      case "ArrowRight": {
        const isForward = event.key === forward;
        if (toEdge) return [row, isForward ? Infinity : 0];
        return [row, column + (isForward ? 1 : -1)];
      }
      case "Home":
        return [toEdge ? 0 : row, 0];
      case "End":
        return [toEdge ? Infinity : row, Infinity];
      case "PageUp":
        return [row - page, column];
      case "PageDown":
        return [row + page, column];
    }
  }

  function handleShortcut(event: KeyboardEvent): boolean {
    const grid = getGrid();
    const key = event.key.toLowerCase();
    if (key === "a") grid.table.selectAllCells();
    else if (key === "y" || (key === "z" && event.shiftKey)) grid.redo();
    else if (key === "z") grid.undo();
    else if (key === "f" && grid.canSearch) {
      grid.search.open = true;
      void nextTick(() => grid.view.value?.focusSearch());
    } else if ((key === "backspace" || key === "delete") && grid.canDeleteRows) {
      grid.deleteSelectedRows();
    } else return false;
    return true;
  }

  /** Returns true when the key did something, so the browser must not act on it. */
  function handleAction(event: KeyboardEvent): boolean {
    const grid = getGrid();
    const { table } = grid;
    const cell = table.getFocusedCell();
    if (event.key === "Escape") {
      if (table.getSelectedCellCount() > 1 && cell) {
        table.setFocusedCell(cell.row.id, cell.column.id);
        return true;
      }
      if (table.getIsSomeRowsSelected() || table.getIsAllRowsSelected()) {
        table.resetRowSelection(true);
        return true;
      }
      return false;
    }
    if (!cell) return false;
    const position = getPosition(cell);

    switch (event.key) {
      case "Enter":
        if (event.shiftKey && grid.canAddRows) void grid.createRow(cell.row.id);
        else grid.startEditing(position);
        return true;
      case "F2":
        grid.startEditing(position);
        return true;
      case " ": {
        // A checkbox, a switch or another control takes the press. Elsewhere it selects the row.
        const isControl = !hasData(cell.column) || getVariant(cell.column) === "boolean";
        if (isControl && !event.shiftKey) grid.startEditing(position);
        // Through the handler, so a later Shift + click ranges from this row.
        else
          cell.row.getToggleSelectedHandler()({ target: { checked: !cell.row.getIsSelected() } });
        return true;
      }
      case "Delete":
      case "Backspace":
        grid.clear();
        return true;
      default:
        // Typing a character replaces the value.
        if (event.key.length !== 1 || !grid.canEdit(cell.column)) return false;
        grid.startEditing(position, event.key);
        return true;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    // A menu or an editor inside the grid has its own keys. `isComposing` is an input method.
    if (event.target !== event.currentTarget || event.altKey || event.isComposing) return;
    const target = getTarget(event);
    if (target) moveTo(...target, event.shiftKey);
    else if (!(isMod(event) ? handleShortcut(event) : handleAction(event))) return;
    event.preventDefault();
  }

  return { moveTo, getPlace, handleKeydown };
}

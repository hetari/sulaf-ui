import type { RowData } from "@tanstack/vue-table";
import { h } from "vue";

import { CONTROL_COLUMN } from "../data-grid";
import type { DataGridColumnDef, DataGridTable, DataGridTableCell } from "../data-grid";
import DataGridSelectCell from "./DataGridSelectCell.vue";
import DataGridSelectHeader from "./DataGridSelectHeader.vue";

type Options<TData extends RowData> = Partial<DataGridColumnDef<TData>> & {
  /** Names a row for screen readers, as in "Select Ada". Without it, the row number is used. */
  rowLabel?: (row: TData) => string;
};

/** A column of checkboxes that select rows. Pass any column option to change it. */
export function getDataGridSelectColumn<TData extends RowData>({
  rowLabel,
  ...options
}: Options<TData> = {}): DataGridColumnDef<TData> {
  return {
    id: "select",
    size: 40,
    minSize: 40,
    ...CONTROL_COLUMN,
    header: ({ table, column }) =>
      h(DataGridSelectHeader, { table: table as DataGridTable, columnId: column.id }),
    cell: ({ cell }) => h(DataGridSelectCell, { cell: cell as DataGridTableCell, rowLabel }),
    ...options,
  } as DataGridColumnDef<TData>;
}

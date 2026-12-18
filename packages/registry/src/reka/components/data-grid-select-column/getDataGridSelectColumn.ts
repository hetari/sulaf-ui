import type { RowData } from "@tanstack/vue-table";
import { h } from "vue";

import { CONTROL_COLUMN } from "../data-grid";
import type { DataGridColumnDef, DataGridTable, DataGridTableCell } from "../data-grid";
import DataGridSelectCell from "./DataGridSelectCell.vue";
import DataGridSelectHeader from "./DataGridSelectHeader.vue";

/** A column of checkboxes that select rows. Pass any column option to change it. */
export function getDataGridSelectColumn<TData extends RowData>(
  options: Partial<DataGridColumnDef<TData>> = {},
): DataGridColumnDef<TData> {
  return {
    id: "select",
    size: 40,
    minSize: 40,
    ...CONTROL_COLUMN,
    header: ({ table }) => h(DataGridSelectHeader, { table: table as DataGridTable }),
    cell: ({ cell }) => h(DataGridSelectCell, { cell: cell as DataGridTableCell }),
    ...options,
  } as DataGridColumnDef<TData>;
}

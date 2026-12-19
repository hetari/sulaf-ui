import type { RowData } from "@tanstack/vue-table";
import { h } from "vue";

import { CONTROL_COLUMN } from "../data-grid";
import type { DataGridColumnDef, DataGridTableCell } from "../data-grid";
import DataGridActionsCell from "./DataGridActionsCell.vue";
import type { GetDataGridActions } from "./types";

type Options<TData extends RowData> = Partial<DataGridColumnDef<TData>> & {
  /** Returns the actions of a row. It runs when the menu opens. */
  actions: GetDataGridActions<TData>;
  /** Names a row for screen readers, as in "Actions for Ada". Without it, the row number is used. */
  rowLabel?: (row: TData) => string;
};

/** A column with a menu of actions for each row. Pass any column option to change it. */
export function getDataGridActionsColumn<TData extends RowData>({
  actions,
  rowLabel,
  ...options
}: Options<TData>): DataGridColumnDef<TData> {
  return {
    id: "actions",
    size: 48,
    minSize: 48,
    ...CONTROL_COLUMN,
    header: () => h("span", { class: "sr-only" }, "Actions"),
    cell: ({ cell }) =>
      h(DataGridActionsCell, { cell: cell as DataGridTableCell, actions, rowLabel }),
    ...options,
  } as DataGridColumnDef<TData>;
}

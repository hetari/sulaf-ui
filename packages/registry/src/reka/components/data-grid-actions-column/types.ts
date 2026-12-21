import type { DataGridCellPartProps, DataGridInstance, DataGridTableCell } from "../data-grid";

export type DataGridActionContext<TData> = { row: TData; rowId: string; grid: DataGridInstance };

export type DataGridAction = {
  label: string;
  onSelect: () => void;
  variant?: "default" | "destructive";
  disabled?: boolean;
  /** Draws a line above the action. */
  separator?: boolean;
};

export type GetDataGridActions<TData> = (context: DataGridActionContext<TData>) => DataGridAction[];

export type DataGridActionsCellProps = DataGridCellPartProps & {
  actions: GetDataGridActions<DataGridTableCell["row"]["original"]>;
  /** Names a row for screen readers. Without it, the row number is used. */
  rowLabel?: (row: DataGridTableCell["row"]["original"]) => string;
};

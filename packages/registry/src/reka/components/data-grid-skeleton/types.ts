import type { DataGridInstance, DataGridStyleProps } from "../data-grid";

// No `disableAnimation`: only the bars inside it move.
export type DataGridSkeletonProps = Pick<DataGridStyleProps, "class"> & {
  /** What screen readers say while the rows load. */
  label?: string;
};

export type DataGridSkeletonToolbarProps = DataGridStyleProps & {
  /** Number of buttons. @preview min=0 max=8 step=1 */
  actionCount?: number;
};

export type DataGridSkeletonGridProps = DataGridStyleProps & {
  /**
   * What `useDataGrid` returns. The skeleton then has the header, column widths and row height of
   * that grid, and `columnCount` is ignored.
   */
  grid?: DataGridInstance;
  /** Set it when the `DataGrid` has `stretchColumns`. It works with `grid` only. */
  stretchColumns?: boolean;
  /** Number of rows. @preview min=1 max=20 step=1 */
  rowCount?: number;
  /** Number of columns. @preview min=1 max=10 step=1 */
  columnCount?: number;
};

import type { DataGridMenuProps, DataGridRowHeight } from "../data-grid";

export type DataGridRowHeightMenuProps = DataGridMenuProps & {
  /** Names of the heights, for another language. */
  labels?: Partial<Record<DataGridRowHeight, string>>;
};

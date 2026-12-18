import type { DataGridColumn, DataGridMenuProps, DataGridStyleProps } from "../data-grid";

export type DataGridFilterMenuProps = DataGridMenuProps;

export type DataGridFilterInputProps = Pick<DataGridStyleProps, "disableAnimation"> & {
  column: DataGridColumn;
};

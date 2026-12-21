import type { DataGridMenuProps, DataGridRowHeight } from "../data-grid";

export type DataGridRowHeightMenuProps = DataGridMenuProps & {
  /** Names of the heights, for another language. */
  labels?: Partial<Record<DataGridRowHeight, string>>;
  /**
   * `localStorage` key that remembers the chosen height. Give each grid its own key.
   * Without it nothing is stored.
   */
  storageKey?: string;
};

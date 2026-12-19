import { createContext } from "reka-ui";
import type { Ref } from "vue";

import type { DataGridInstance } from "./types";

/** State that `DataGrid` shares with its parts and with the cells you render. */
export interface DataGridContext {
  grid: DataGridInstance;
  id: string;
  /** True when motion is allowed by the prop and by the user. */
  animated: Readonly<Ref<boolean>>;
  disableAnimation: Readonly<Ref<boolean>>;
  /** True for a moment after a sort, while rows glide to their new places. */
  settling: Readonly<Ref<boolean>>;
  /** Set for a moment after the row height changes: the old height, and how far the grid scrolled. */
  reflow: Readonly<Ref<{ from: number; shift: number } | null>>;
  getCellId: (rowIndex: number, columnIndex: number) => string;
  fitColumn: (columnId: string) => void;
}

export const [useDataGridContext, provideDataGridContext] =
  createContext<DataGridContext>("DataGrid");

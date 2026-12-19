import type {
  Cell,
  Column,
  ColumnDef,
  Header,
  Row,
  RowData,
  Table,
  TableOptions,
} from "@tanstack/vue-table";
import type { DateValue, PopoverContentProps } from "reka-ui";
import type { Component, HTMLAttributes, MaybeRef, MaybeRefOrGetter, ShallowRef } from "vue";

import type { DataGridFeatures } from "./features";
import type { DataGridMessages } from "./messages";

type WithClass = { class?: HTMLAttributes["class"] };

// Parts read rows of any shape. The row type stays exact in `useDataGrid` and `DataGrid`.
// oxlint-disable-next-line typescript/no-explicit-any
export type AnyRow = any;

export type DataGridTable<TData extends RowData = AnyRow> = Table<DataGridFeatures, TData>;
export type DataGridColumn<TData extends RowData = AnyRow> = Column<DataGridFeatures, TData>;
export type DataGridColumnDef<TData extends RowData = AnyRow> = ColumnDef<
  DataGridFeatures,
  TData,
  AnyRow
>;
export type DataGridTableCell = Cell<DataGridFeatures, AnyRow, AnyRow>;
export type DataGridTableHeader = Header<DataGridFeatures, AnyRow, AnyRow>;

export type DataGridRowHeight = "short" | "medium" | "tall" | "extra-tall";

export type DataGridTone =
  | "primary"
  | "destructive"
  | "chart-1"
  | "chart-2"
  | "chart-3"
  | "chart-4"
  | "chart-5";

export type DataGridOption = {
  label: string;
  value: string;
  icon?: Component;
  /** Tints the pill of the option, with a dot when it has no icon. */
  tone?: DataGridTone;
};

export type DataGridFile = { id: string; name: string; size: number; type: string; url?: string };

export type DataGridVariant =
  | "text"
  | "long-text"
  | "number"
  | "url"
  | "boolean"
  | "select"
  | "multi-select"
  | "date"
  | "file";

type VariantMeta =
  | { variant?: "text" | "long-text" | "url" | "date" }
  | {
      variant: "number";
      min?: number;
      max?: number;
      step?: number;
      /** `Intl.NumberFormat` options for how the value shows. You still edit the plain number. */
      format?: Intl.NumberFormatOptions;
    }
  | { variant: "boolean"; control?: "checkbox" | "switch" }
  | { variant: "select" | "multi-select"; options: readonly DataGridOption[] }
  | {
      variant: "file";
      accept?: string;
      multiple?: boolean;
      maxFiles?: number;
      /** In bytes. */
      maxFileSize?: number;
    };

export type DataGridColumnMeta = VariantMeta & {
  /** Name in menus and for screen readers. Defaults to a text `header`, or the column id. */
  label?: string;
  /** Icon in the header. Defaults to the icon of the variant. */
  icon?: Component;
  /** Blocks editing of this column. */
  readOnly?: boolean;
  /** Your own editor. It gets `DataGridEditorProps` and emits `commit` and `cancel`. */
  editor?: Component;
  /** Reads pasted text. Return `undefined` to skip the cell. */
  parseValue?: (text: string) => unknown;
  /** Text the cell shows. Search looks in it too. */
  formatValue?: (value: unknown) => string;
  /** Value after you clear the cell. */
  emptyValue?: unknown;
};

export type DataGridEditorProps = DataGridCellPartProps & {
  value: unknown;
  /** The character that started the edit, when the user started by typing. */
  text?: string;
};

export type DataGridMove = "up" | "down" | "next" | "previous";

export type DataGridEditorEmits = {
  /** Saves the value. `move` also moves to another cell. */
  commit: [value: unknown, move?: DataGridMove];
  cancel: [];
};

export type DataGridCellPosition = { rowId: string; columnId: string };

export type DataGridCellUpdate = DataGridCellPosition & { value: unknown };

export type DataGridCellChange = DataGridCellPosition & {
  previousValue: unknown;
  newValue: unknown;
};

export type DataGridChangeReason =
  | "edit"
  | "clear"
  | "paste"
  | "update-cells"
  | "add-rows"
  | "delete-rows"
  | "undo"
  | "redo";

export type DataGridChangeDetails<TData = AnyRow> = {
  reason: DataGridChangeReason;
  changes: DataGridCellChange[];
  addedRows: TData[];
  removedRows: TData[];
};

export type DataGridCreateRowDetails =
  | { reason: "add-row" | "paste" }
  | { reason: "insert-below"; afterRowId: string };

export type DataGridAddRowsOptions = {
  /** Adds the rows after this one. Without it, they go to the end. */
  afterRowId?: string;
};

export type UseDataGridOptions<TData extends RowData> = {
  /** The rows. Pass a ref, and the grid writes every change back to it. */
  data: MaybeRefOrGetter<readonly TData[]>;
  columns: MaybeRefOrGetter<readonly DataGridColumnDef<TData>[]>;
  /** Returns the unique id of a row. Defaults to its index, which breaks when rows move. */
  getRowId?: (row: TData, index: number) => string;
  /** Runs after every change, with the new rows and what changed. */
  onDataChange?: (data: TData[], details: DataGridChangeDetails<TData>) => void;
  /** Blocks all editing. `updateCells` still works from your code. */
  readOnly?: MaybeRefOrGetter<boolean>;
  /** Returns a new row. It lets people add rows. Return `null` to add none. */
  createRow?: (details: DataGridCreateRowDetails) => TData | null | Promise<TData | null>;
  /** Lets people delete rows. */
  enableRowDeletion?: MaybeRefOrGetter<boolean>;
  /** Opens search with Ctrl/Cmd + F while the grid has focus. */
  enableSearch?: MaybeRefOrGetter<boolean>;
  /** Lets people paste. On by default. */
  enablePaste?: MaybeRefOrGetter<boolean>;
  /** Number of steps that undo keeps. `0` turns undo off. */
  maxHistory?: number;
  rowHeight?: DataGridRowHeight;
  /** Start state, such as `sorting` and `columnPinning`. */
  initialState?: TableOptions<DataGridFeatures, TData>["initialState"];
  /** Any other TanStack Table option, such as `manualSorting`. */
  tableOptions?: Partial<TableOptions<DataGridFeatures, TData>>;
  /** Uploads the files of a `file` cell. Without it, the files stay in the browser. */
  uploadFiles?: (details: DataGridCellPosition & { files: File[] }) => Promise<DataGridFile[]>;
  deleteFiles?: (details: DataGridCellPosition & { fileIds: string[] }) => Promise<void> | void;
  /** Replaces the screen reader text. Return an empty string to say nothing. */
  messages?: MaybeRef<Partial<DataGridMessages>>;
};

/** What the mounted `DataGrid` offers to the headless part. */
export type DataGridView = {
  focus: () => void;
  focusSearch: () => void;
  scrollTo: (rowIndex: number, columnIndex: number) => void;
  /** Rows that fit on one page. */
  pageSize: () => number;
  /** Clicks the control inside a cell, such as a checkbox. */
  press: (position: DataGridCellPosition) => void;
};

export type DataGridPasteRequest = { text: string; rowsNeeded: number };

export interface DataGridInstance<TData extends RowData = AnyRow> {
  /** The TanStack table. Use it for sorting, filters, pinning and selection. */
  table: DataGridTable<TData>;
  readonly readOnly: boolean;
  readonly locale: string;
  readonly dir: "ltr" | "rtl";
  rowHeight: DataGridRowHeight;
  readonly canAddRows: boolean;
  readonly canDeleteRows: boolean;
  readonly canPaste: boolean;
  readonly canSearch: boolean;

  readonly editing: (DataGridCellPosition & { text?: string }) | null;
  canEdit: (column: DataGridColumn) => boolean;
  startEditing: (position: DataGridCellPosition, text?: string) => void;
  stopEditing: (move?: DataGridMove) => void;
  /** Saves what the user typed or picked in a cell. */
  editCell: (update: DataGridCellUpdate) => void;

  updateCells: (
    updates: DataGridCellUpdate | readonly DataGridCellUpdate[],
    options?: { history?: boolean },
  ) => void;
  /** Adds rows and returns their ids. */
  addRows: (rows: readonly TData[], options?: DataGridAddRowsOptions) => string[];
  deleteRows: (rowIds: readonly string[]) => void;
  /** Adds one row from `createRow` and moves to it. */
  createRow: (afterRowId?: string) => Promise<void>;
  /** Deletes the selected rows, or the rows of the selected cells. */
  deleteSelectedRows: () => void;

  readonly canUndo: boolean;
  readonly canRedo: boolean;
  undo: () => void;
  redo: () => void;
  clearHistory: () => void;

  /** Text of the selected cells, with tabs between columns. */
  copyText: () => string;
  copy: () => Promise<void>;
  cut: () => Promise<void>;
  paste: () => Promise<void>;
  clear: () => void;
  markCopied: (cut: boolean) => void;
  pasteText: (text: string) => void;
  isCut: (position: DataGridCellPosition) => boolean;
  /** A paste that needs more rows than the grid has. */
  readonly pasteRequest: DataGridPasteRequest | null;
  answerPaste: (addRows: boolean | null) => Promise<void>;

  search: DataGridSearchState;

  /** Moves to a cell and scrolls to it. */
  focusCell: (position: DataGridCellPosition) => void;
  focus: () => void;
  handleKeydown: (event: KeyboardEvent) => void;
  onFlash: (listener: (changes: readonly DataGridCellChange[]) => void) => { off: () => void };
  view: ShallowRef<DataGridView | null>;
  uploadFiles?: UseDataGridOptions<TData>["uploadFiles"];
  deleteFiles?: UseDataGridOptions<TData>["deleteFiles"];
}

export interface DataGridSearchState {
  open: boolean;
  query: string;
  readonly matches: readonly DataGridCellPosition[];
  readonly index: number;
  next: () => void;
  previous: () => void;
  matchOf: (position: DataGridCellPosition) => "active" | "match" | undefined;
}

/** Style props that every part takes. Change one here, and it changes in all of them. */
export type DataGridStyleProps = WithClass & {
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
};

/** Props of the grid, and of every part that you place outside it. */
export type DataGridBaseProps<TData extends RowData = AnyRow> = DataGridStyleProps & {
  /** What `useDataGrid` returns. */
  grid: DataGridInstance<TData>;
};

/** Props of every menu that opens from a button. */
export type DataGridMenuProps = DataGridBaseProps &
  Pick<PopoverContentProps, "align" | "side" | "sideOffset"> & {
    /** Blocks the menu. */
    disabled?: boolean;
  };

export type DataGridProps<TData extends RowData = AnyRow> = DataGridBaseProps<TData> & {
  /** Largest height in px. The grid is shorter when it has few rows. @preview min=200 max=800 step=20 */
  height?: number;
  /** Widens the columns to fill the grid. */
  stretchColumns?: boolean;
  /** Shows skeleton rows with no rows yet, and keeps the rows with a line under the header after. */
  loading?: boolean;
  /** Why the rows did not load. It shows with a Retry button, and the rows stay. */
  error?: string;
};

/** Props of every part that draws or edits one cell. */
export type DataGridCellPartProps = { cell: DataGridTableCell };

export type DataGridCellProps = WithClass &
  DataGridCellPartProps & {
    rowIndex: number;
    columnIndex: number;
  };

export type DataGridColumnHeaderProps = WithClass & { header: DataGridTableHeader };

export type DataGridSearchProps = WithClass & {
  placeholder?: string;
};

export type DataGridVariantIconProps = { variant: DataGridVariant };

export type DataGridPopoverEditorProps = WithClass & { label: string };

export type DataGridCalendarProps = { modelValue?: DateValue };

type RenderedColumn = { id: string; index: number };

/** The rendered columns, split where the gaps of the hidden ones go. */
export type DataGridColumnWindow = {
  start: RenderedColumn[];
  center: RenderedColumn[];
  end: RenderedColumn[];
};

export type DataGridColumnsProps = { columns: DataGridColumnWindow };

export type DataGridRowProps = DataGridColumnsProps & {
  row: Row<DataGridFeatures, AnyRow>;
  index: number;
  top: number;
};

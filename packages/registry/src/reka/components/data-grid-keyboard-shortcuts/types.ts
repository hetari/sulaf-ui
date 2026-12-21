import type { DataGridBaseProps } from "../data-grid";

export type DataGridKeyboardShortcutsProps = DataGridBaseProps & {
  /** Opens the dialog. Use with `v-model:open`. */
  open?: boolean;
};

export type DataGridShortcut = { keys: string[]; description: string };
export type DataGridShortcutGroup = { title: string; shortcuts: DataGridShortcut[] };

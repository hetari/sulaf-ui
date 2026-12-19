import type { DataGridInstance } from "../data-grid";
import type { DataGridShortcutGroup } from "./types";

/** The keys that work now. `mod` is the name of the Ctrl or Cmd key. */
export const getShortcuts = (grid: DataGridInstance, mod: string): DataGridShortcutGroup[] => [
  {
    title: "Move",
    shortcuts: [
      { keys: ["↑", "↓", "←", "→"], description: "Move one cell" },
      { keys: [mod, "Arrow"], description: "Move to the edge of the grid" },
      { keys: ["Home"], description: "First cell of the row" },
      { keys: ["End"], description: "Last cell of the row" },
      { keys: [mod, "Home"], description: "First cell of the grid" },
      { keys: [mod, "End"], description: "Last cell of the grid" },
      { keys: ["PgUp"], description: "Up one page" },
      { keys: ["PgDn"], description: "Down one page" },
      { keys: ["←", "→"], description: "Move between column headers" },
      { keys: ["Enter"], description: "Open the menu of a column header" },
    ],
  },
  {
    title: "Select",
    shortcuts: [
      { keys: ["Shift", "Arrow"], description: "Extend the selection" },
      { keys: [mod, "A"], description: "Select all cells" },
      { keys: [mod, "Click"], description: "Add a cell to the selection" },
      { keys: ["Shift", "Click"], description: "Select up to a cell" },
      { keys: ["Shift", "Space"], description: "Select the row" },
      { keys: ["Esc"], description: "Clear the selection" },
    ],
  },
  {
    title: "Copy and edit",
    shortcuts: [
      { keys: [mod, "C"], description: "Copy" },
      ...(grid.readOnly
        ? []
        : [
            { keys: ["Enter"], description: "Edit, or save and move down" },
            { keys: ["F2"], description: "Edit" },
            { keys: ["Space"], description: "Edit, or toggle a checkbox" },
            { keys: ["Any character"], description: "Replace the value" },
            { keys: ["Tab"], description: "Save and move to the next cell" },
            { keys: ["Shift", "Tab"], description: "Save and move to the previous cell" },
            { keys: ["Shift", "Enter"], description: "Save and move up" },
            { keys: [mod, "Enter"], description: "Save long text and move down" },
            { keys: ["Esc"], description: "Cancel the edit" },
            { keys: ["Del"], description: "Clear the cells" },
            { keys: [mod, "X"], description: "Cut" },
            { keys: [mod, "Z"], description: "Undo" },
            { keys: [mod, "Shift", "Z"], description: "Redo" },
          ]),
      ...(grid.canPaste ? [{ keys: [mod, "V"], description: "Paste" }] : []),
      ...(grid.canAddRows ? [{ keys: ["Shift", "Enter"], description: "Insert a row below" }] : []),
      ...(grid.canDeleteRows
        ? [{ keys: [mod, "Backspace"], description: "Delete the selected rows" }]
        : []),
    ],
  },
  {
    title: "Find",
    shortcuts: [
      ...(grid.canSearch
        ? [
            { keys: [mod, "F"], description: "Find in the grid" },
            { keys: ["Enter"], description: "Next match" },
            { keys: ["Shift", "Enter"], description: "Previous match" },
            { keys: ["Esc"], description: "Close the search" },
          ]
        : []),
      { keys: [mod, "/"], description: "Show these shortcuts" },
    ],
  },
];

import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "data-grid",
  title: "Data Grid",
  categories: ["data-display"],
  description:
    "An editable data grid with virtual rows and columns, keyboard navigation, copy and paste, undo and search.",
  meta: {
    docs: {
      whenToUse: [
        "People edit a table like a spreadsheet, with copy and paste, undo and keyboard control.",
        "Thousands of rows: only the rows and columns on screen are rendered.",
      ],
      avoid: ["A table that people only read or sort: use the shadcn-vue Data Table."],
      anatomy: `<DataGrid />`,
      dataAttributes: [
        { part: "DataGrid", name: "data-slot", values: "data-grid" },
        { part: "DataGridCell", name: "data-slot", values: "data-grid-cell" },
        { part: "DataGridCell", name: "data-focused", values: "present on the active cell" },
        { part: "DataGridCell", name: "data-selected", values: "present when selected" },
        { part: "DataGridCell", name: "data-editing", values: "present while you edit it" },
        { part: "DataGridCell", name: "data-cut", values: "present when cut" },
        {
          part: "DataGridCell",
          name: "data-match",
          values: "match | active, when search finds it",
        },
        { part: "DataGridCell", name: "data-pinned", values: "start | end" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/",
        keys: [
          { key: "Arrow keys", description: "Moves one cell." },
          { key: "Home / End", description: "Moves to the first or last cell of the row." },
          { key: "Enter / F2", description: "Edits the cell." },
          { key: "Space", description: "Selects the row, or toggles a checkbox cell." },
          { key: "Escape", description: "Cancels the edit, or clears the selection." },
          { key: "Shift + Arrow keys", description: "Extends the selection." },
          { key: "Shift + Left / Right (header)", description: "Resizes the column." },
        ],
      },
    },
  },
});

import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "json-tree-view",
  title: "JSON Tree View",
  categories: ["data-display"],
  description:
    "Shows JSON and other JavaScript values, such as maps and sets, as a tree that opens level by level.",
  cssVars: {
    light: {
      "info-foreground": "var(--color-blue-700)",
      "success-foreground": "var(--color-emerald-700)",
      "warning-foreground": "var(--color-amber-700)",
    },
    dark: {
      "info-foreground": "var(--color-blue-400)",
      "success-foreground": "var(--color-emerald-400)",
      "warning-foreground": "var(--color-amber-400)",
    },
    theme: {
      "color-info-foreground": "var(--info-foreground)",
      "color-success-foreground": "var(--success-foreground)",
      "color-warning-foreground": "var(--warning-foreground)",
    },
  },
  meta: {
    docs: {
      whenToUse: [
        "People read an API response, state or log value that is too long for a raw dump.",
      ],
      avoid: [
        "Folders and files, or your own tree data: use tree-view.",
        "Editable name and value pairs: use key-value.",
        "Editing JSON as text: use code-editor.",
      ],
      dataAttributes: [
        { part: "JsonTreeView", name: "data-slot", values: "tree-view" },
        { part: "Value", name: "data-type", values: "the type, such as string, number or map" },
        { part: "Key", name: "data-slot", values: "json-tree-view-key" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/",
        keys: [
          { key: "ArrowDown / ArrowUp", description: "Moves focus to the next or previous row." },
          {
            key: "ArrowRight",
            description: "Opens a closed row. On an open row, moves to its first child.",
          },
          {
            key: "ArrowLeft",
            description: "Closes an open row. On other rows, moves to the parent.",
          },
          {
            key: "Home / End, PageUp / PageDown",
            description: "Moves to the first or last visible row.",
          },
          {
            key: "Enter / Space",
            description: "Opens or closes the row. With `selectable`, selects it.",
          },
          {
            key: "Shift + ArrowDown / ArrowUp",
            description: "With `multiple`, moves and toggles the selection of the next row.",
          },
          {
            key: "Ctrl / Cmd + A",
            description: "With `multiple`, selects all rows, or clears them when all are selected.",
          },
          { key: "Type a character", description: "Moves to the next row that starts with it." },
          { key: "*", description: "Opens all rows at the level of the focused row." },
          { key: "Tab", description: "Moves to a link or button that the `value` slot adds." },
        ],
      },
    },
  },
});

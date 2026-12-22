import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "tree-view",
  title: "Tree View",
  categories: ["data-display"],
  description: "Nested folders and hierarchical data with expand, collapse, and selection.",
  meta: {
    docs: {
      whenToUse: [
        "The data has levels, such as folders and files, and people open and select branches.",
      ],
      avoid: [
        "A flat list of options: use listbox.",
        "Showing JSON or another JavaScript value: use json-tree-view.",
        "A few sections that show or hide content: use the shadcn-vue Accordion.",
      ],
      anatomy: `<TreeView v-slot="{ flattenItems }">
  <TreeViewItem v-for="item in flattenItems" :key="item._id" v-bind="item.bind" />
</TreeView>

<TreeView>
  <TreeViewVirtualizer v-slot="{ item }">
    <TreeViewItem v-bind="item.bind" />
  </TreeViewVirtualizer>
</TreeView>`,
      dataAttributes: [
        { part: "TreeView", name: "data-slot", values: "tree-view" },
        { part: "TreeViewItem", name: "data-slot", values: "tree-view-item" },
        { part: "TreeViewItem", name: "data-indent", values: "the level, from 1" },
        { part: "TreeViewItem", name: "data-expanded", values: "present when expanded" },
        { part: "TreeViewItem", name: "data-selected", values: "present when selected" },
        { part: "TreeViewItem", name: "data-disabled", values: "present when disabled" },
        { part: "TreeViewVirtualizer", name: "data-slot", values: "tree-view-virtualizer" },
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
            description:
              "Selects the focused row, or clears it. With `replace`, it stays selected.",
          },
          { key: "Type a character", description: "Moves to the next row that starts with it." },
          { key: "*", description: "Opens the focused row and the rows that share its parent." },
          {
            key: "Shift + ArrowDown / ArrowUp",
            description:
              "With `multiple`, moves focus and selects or clears that row. With `replace`, extends the range.",
          },
          {
            key: "Shift + Space",
            description:
              "With `multiple`, selects the rows from the last selected one to this one.",
          },
          {
            key: "Ctrl / Cmd + Shift + Home / End",
            description:
              "With `multiple`, selects the rows from this one to the first or last, and moves there.",
          },
          {
            key: "Ctrl / Cmd + A",
            description: "With `multiple`, selects all rows, or clears them when all are selected.",
          },
        ],
      },
    },
  },
});

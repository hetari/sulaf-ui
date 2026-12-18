import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "selection-toolbar",
  title: "Selection Toolbar",
  categories: ["overlays"],
  description:
    "A floating toolbar that appears on text selection with formatting and utility actions.",
  meta: {
    docs: {
      whenToUse: ["Formatting, copy and other actions on text that the user selects."],
      avoid: ["Actions for selected rows or cards: use action-bar."],
      anatomy: `<SelectionToolbar>
  <SelectionToolbarItem />
  <SelectionToolbarSeparator />
</SelectionToolbar>`,
      dataAttributes: [
        { part: "SelectionToolbar", name: "data-slot", values: "selection-toolbar" },
        { part: "SelectionToolbar", name: "data-state", values: "open | closed" },
        { part: "SelectionToolbarItem", name: "data-slot", values: "selection-toolbar-item" },
        {
          part: "SelectionToolbarSeparator",
          name: "data-slot",
          values: "selection-toolbar-separator",
        },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/",
        keys: [
          { key: "Alt+F10", description: "Moves focus from the selection to the toolbar." },
          { key: "Tab", description: "The toolbar is one tab stop." },
          { key: "ArrowRight / ArrowLeft", description: "Moves to the next or previous item." },
          { key: "Home / End", description: "Moves to the first or last item." },
          { key: "Enter / Space", description: "Runs the item." },
          {
            key: "Escape",
            description:
              "Closes the toolbar. After the shortcut, the selection stays. Otherwise it clears.",
          },
        ],
      },
    },
  },
});

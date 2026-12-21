import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "listbox",
  title: "Listbox",
  categories: ["selection"],
  description: "A keyboard-navigable list of options with single or multiple selection.",
  meta: {
    docs: {
      whenToUse: ["The options are always visible, such as a list of channels."],
      avoid: [
        "A list in a popup: use the shadcn-vue Select, or autocomplete to search it.",
        "Nested data, such as folders: use tree-view.",
      ],
      anatomy: `<Listbox>
  <ListboxFilter />
  <ListboxContent>
    <ListboxGroup>
      <ListboxGroupLabel />
      <ListboxItem />
    </ListboxGroup>
  </ListboxContent>
</Listbox>`,
      dataAttributes: [
        { part: "Listbox", name: "data-slot", values: "listbox" },
        { part: "ListboxFilter", name: "data-slot", values: "listbox-filter" },
        { part: "ListboxContent", name: "data-slot", values: "listbox-content" },
        { part: "ListboxGroup", name: "data-slot", values: "listbox-group" },
        { part: "ListboxGroupLabel", name: "data-slot", values: "listbox-group-label" },
        { part: "ListboxItem", name: "data-slot", values: "listbox-item" },
        { part: "ListboxItem", name: "data-highlighted", values: "present when highlighted" },
        { part: "ListboxItem", name: "data-state", values: "checked | unchecked" },
        { part: "ListboxItem", name: "data-disabled", values: "present when disabled" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/",
        keys: [
          {
            key: "ArrowDown / ArrowUp",
            description: "Moves the highlight to the next or previous item.",
          },
          { key: "Home / End", description: "Moves the highlight to the first or last item." },
          { key: "Space / Enter", description: "Selects the highlighted item." },
          {
            key: "Shift + ArrowDown / ArrowUp",
            description: "Extends the selection when `multiple` is set.",
          },
          { key: "Ctrl + A", description: "Selects all items when `multiple` is set." },
        ],
      },
    },
  },
});

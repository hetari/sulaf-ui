import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "autocomplete",
  title: "Autocomplete",
  categories: ["selection"],
  description:
    "Searchable single or multiple select with a filtered list, built on Reka UI Combobox and shadcn-vue.",
  meta: {
    docs: {
      whenToUse: [
        "The list is too long to scan, so the user types to filter it.",
        "The value must be an item of the list, one or many.",
      ],
      avoid: [
        "Free text with suggestions: use Reka UI Autocomplete.",
        "Options that are always visible: use listbox.",
        "Commands or nested pages: use command-stack.",
      ],
      anatomy: `<Autocomplete>
  <AutocompleteControl>
    <AutocompleteInput />
    <AutocompleteClear />
    <AutocompleteTrigger />
  </AutocompleteControl>
  <AutocompleteContent>
    <AutocompleteLoading />
    <AutocompleteEmpty />
    <AutocompleteList>
      <AutocompleteGroup>
        <AutocompleteLabel />
        <AutocompleteItem />
      </AutocompleteGroup>
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>`,
      dataAttributes: [
        { part: "AutocompleteTrigger", name: "data-state", values: "open | closed" },
        { part: "AutocompleteContent", name: "data-state", values: "open | closed" },
        { part: "AutocompleteContent", name: "data-side", values: "top | right | bottom | left" },
        { part: "AutocompleteContent", name: "data-empty", values: "present when no item matches" },
        { part: "AutocompleteItem", name: "data-state", values: "checked | unchecked" },
        { part: "AutocompleteItem", name: "data-highlighted", values: "present when active" },
        { part: "AutocompleteItem", name: "data-disabled", values: "present when disabled" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/",
        keys: [
          { key: "Arrow Down / Arrow Up", description: "Opens the list, then moves through it." },
          { key: "Enter", description: "Selects the highlighted item." },
          { key: "Escape", description: "Closes the list." },
          { key: "Home / End", description: "Highlights the first or last item." },
        ],
      },
    },
  },
});

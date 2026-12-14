import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "autocomplete",
  title: "Autocomplete",
  description:
    "Searchable single or multiple select with a filtered list, built on Reka UI Combobox and shadcn-vue.",
  meta: {
    docs: {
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
        { part: "Autocomplete", name: "data-slot", values: "autocomplete" },
        { part: "AutocompleteControl", name: "data-slot", values: "autocomplete-control" },
        { part: "AutocompleteInput", name: "data-slot", values: "autocomplete-input" },
        { part: "AutocompleteClear", name: "data-slot", values: "autocomplete-clear" },
        { part: "AutocompleteTrigger", name: "data-slot", values: "autocomplete-trigger" },
        { part: "AutocompleteTrigger", name: "data-state", values: "open | closed" },
        { part: "AutocompleteContent", name: "data-slot", values: "autocomplete-content" },
        { part: "AutocompleteContent", name: "data-state", values: "open | closed" },
        { part: "AutocompleteContent", name: "data-side", values: "top | right | bottom | left" },
        { part: "AutocompleteContent", name: "data-empty", values: "present when no item matches" },
        { part: "AutocompleteLoading", name: "data-slot", values: "autocomplete-loading" },
        { part: "AutocompleteEmpty", name: "data-slot", values: "autocomplete-empty" },
        { part: "AutocompleteList", name: "data-slot", values: "autocomplete-list" },
        { part: "AutocompleteGroup", name: "data-slot", values: "autocomplete-group" },
        { part: "AutocompleteLabel", name: "data-slot", values: "autocomplete-label" },
        { part: "AutocompleteItem", name: "data-slot", values: "autocomplete-item" },
        { part: "AutocompleteItem", name: "data-state", values: "checked | unchecked" },
        { part: "AutocompleteItem", name: "data-highlighted", values: "present when active" },
        { part: "AutocompleteItem", name: "data-disabled", values: "present when disabled" },
        {
          part: "Item check mark",
          name: "data-slot",
          values: "autocomplete-item-indicator",
        },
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

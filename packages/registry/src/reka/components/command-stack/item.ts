import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "command-stack",
  title: "Command Stack",
  categories: ["actions"],
  description:
    "A searchable command list with nested pages that works inline, in a popover, or in a dialog.",
  meta: {
    docs: {
      whenToUse: [
        "A command palette, a filter menu, or a search with steps, where an item can open another page.",
      ],
      avoid: ["Picking a value for a form: use autocomplete."],
      anatomy: `<CommandStack>
  <CommandStackBreadcrumb />
  <CommandStackInput />
  <CommandStackList>
    <CommandStackEmpty />
    <CommandStackLoading />
    <CommandStackPage value="root">
      <CommandStackGroup>
        <CommandStackItem page="projects">
          <CommandStackShortcut />
        </CommandStackItem>
      </CommandStackGroup>
      <CommandStackSeparator />
    </CommandStackPage>
    <CommandStackPage value="projects">
      <CommandStackItem />
    </CommandStackPage>
  </CommandStackList>
</CommandStack>`,
      dataAttributes: [
        { part: "CommandStack", name: "data-slot", values: "command-stack" },
        { part: "CommandStackBreadcrumb", name: "data-slot", values: "command-stack-breadcrumb" },
        { part: "CommandStackInput", name: "data-slot", values: "command-stack-input" },
        {
          part: "CommandStackInput",
          name: "data-variant",
          values: "default | line (on the input wrapper)",
        },
        { part: "CommandStackList", name: "data-slot", values: "command-stack-list" },
        { part: "CommandStackEmpty", name: "data-slot", values: "command-stack-empty" },
        { part: "CommandStackLoading", name: "data-slot", values: "command-stack-loading" },
        { part: "CommandStackGroup", name: "data-slot", values: "command-stack-group" },
        { part: "CommandStackItem", name: "data-slot", values: "command-stack-item" },
        {
          part: "CommandStackItem",
          name: "data-checked",
          values: "true | false, on pages with a selection mode",
        },
        { part: "CommandStackItem", name: "data-highlighted", values: "present when highlighted" },
        { part: "CommandStackShortcut", name: "data-slot", values: "command-stack-shortcut" },
        { part: "CommandStackSeparator", name: "data-slot", values: "command-stack-separator" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/",
        keys: [
          {
            key: "ArrowDown / ArrowUp",
            description: "Moves the highlight to the next or previous item.",
          },
          { key: "Home / End", description: "Moves the highlight to the first or last item." },
          {
            key: "Enter",
            description: "Selects the highlighted item. An item with a page opens that page.",
          },
          { key: "Backspace", description: "In an empty input, goes back one page." },
        ],
      },
    },
  },
});

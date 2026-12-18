import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "month-picker",
  title: "Month Picker",
  categories: ["date-time"],
  description: "A calendar of the months of a year, to pick one month or a range of months.",
  // The values are `DateValue` objects, which the user builds with this package.
  dependencies: ["@internationalized/date"],
  meta: {
    docs: {
      whenToUse: [
        "The answer is a month and a year, such as a billing month or a card expiry.",
        "The user picks a period in whole months, with `range`.",
      ],
      avoid: ["A single day: use date-field.", "Only a year: use year-picker."],
      anatomy: `<MonthPicker>
  <MonthPickerHeader>
    <MonthPickerPrev />
    <MonthPickerHeading />
    <MonthPickerNext />
  </MonthPickerHeader>
  <MonthPickerGrid />
</MonthPicker>`,
      dataAttributes: [
        { part: "MonthPicker", name: "data-slot", values: "month-picker" },
        { part: "MonthPicker", name: "data-disabled", values: "present when disabled" },
        { part: "MonthPicker", name: "data-readonly", values: "present when read only" },
        {
          part: "MonthPicker",
          name: "data-invalid",
          values: "present when the value is a disabled or unavailable month",
        },
        { part: "MonthPickerHeader", name: "data-slot", values: "month-picker-header" },
        { part: "MonthPickerHeading", name: "data-slot", values: "month-picker-heading" },
        { part: "MonthPickerPrev", name: "data-slot", values: "month-picker-prev" },
        { part: "MonthPickerNext", name: "data-slot", values: "month-picker-next" },
        { part: "MonthPickerGrid", name: "data-slot", values: "month-picker-grid" },
        { part: "Month cell", name: "data-slot", values: "month-picker-cell-trigger" },
        { part: "Month cell", name: "data-selected", values: "present when selected" },
        { part: "Month cell", name: "data-today", values: "present on the current month" },
        { part: "Month cell", name: "data-disabled", values: "present when disabled" },
        { part: "Month cell", name: "data-unavailable", values: "present when unavailable" },
        { part: "Month cell", name: "data-selection-start", values: "first month of a range" },
        { part: "Month cell", name: "data-selection-end", values: "last month of a range" },
        { part: "Month cell", name: "data-highlighted", values: "present in the range preview" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/",
        keys: [
          { key: "Tab", description: "Moves between the arrow buttons and the month grid." },
          {
            key: "Arrow Left / Arrow Right",
            description: "Moves to the previous or next month.",
          },
          { key: "Arrow Up / Arrow Down", description: "Moves up or down one row (four months)." },
          { key: "Home / End", description: "Moves to the first or last month of the row." },
          { key: "Page Up / Page Down", description: "Moves to the previous or next year." },
          {
            key: "Enter / Space",
            description:
              "Picks the focused month. On an arrow button, shows the previous or next year.",
          },
          { key: "Escape", description: "With `range`, cancels a range that has only a start." },
        ],
      },
    },
  },
});

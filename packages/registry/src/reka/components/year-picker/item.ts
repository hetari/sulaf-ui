import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "year-picker",
  title: "Year Picker",
  categories: ["date-time"],
  description: "A grid of years, to pick one year, several years or a range of years.",
  // The values are `DateValue` objects, which the user builds with this package.
  dependencies: ["@internationalized/date"],
  meta: {
    docs: {
      whenToUse: [
        "The user picks a year, several years or a span of years, such as a graduation year or a report period.",
      ],
      avoid: ["A single day: use date-field.", "A month: use month-picker."],
      anatomy: `<YearPicker>
  <YearPickerHeader>
    <YearPickerPrev />
    <YearPickerHeading />
    <YearPickerNext />
  </YearPickerHeader>
  <YearPickerGrid />
</YearPicker>`,
      dataAttributes: [
        { part: "YearPicker", name: "data-slot", values: "year-picker" },
        { part: "YearPicker", name: "data-disabled", values: "present when disabled" },
        { part: "YearPicker", name: "data-readonly", values: "present when read only" },
        {
          part: "YearPicker",
          name: "data-invalid",
          values: "present when the value is a disabled or unavailable year",
        },
        { part: "YearPickerHeader", name: "data-slot", values: "year-picker-header" },
        { part: "YearPickerHeading", name: "data-slot", values: "year-picker-heading" },
        { part: "YearPickerPrev", name: "data-slot", values: "year-picker-prev" },
        { part: "YearPickerNext", name: "data-slot", values: "year-picker-next" },
        { part: "YearPickerGrid", name: "data-slot", values: "year-picker-grid" },
        { part: "Year cell", name: "data-slot", values: "year-picker-cell-trigger" },
        { part: "Year cell", name: "data-selected", values: "present when selected" },
        { part: "Year cell", name: "data-today", values: "present on the current year" },
        { part: "Year cell", name: "data-disabled", values: "present when disabled" },
        { part: "Year cell", name: "data-unavailable", values: "present when unavailable" },
        { part: "Year cell", name: "data-selection-start", values: "first year of a range" },
        { part: "Year cell", name: "data-selection-end", values: "last year of a range" },
        { part: "Year cell", name: "data-highlighted", values: "present in the range preview" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/",
        keys: [
          { key: "Tab", description: "Moves between the arrow buttons and the year grid." },
          { key: "Arrow Left / Arrow Right", description: "Moves to the previous or next year." },
          { key: "Arrow Up / Arrow Down", description: "Moves up or down one row (four years)." },
          { key: "Home / End", description: "Moves to the first or last year of the row." },
          {
            key: "Page Up / Page Down",
            description: "Moves to the previous or next page of years.",
          },
          {
            key: "Enter / Space",
            description:
              "Picks the focused year. On an arrow button, shows the previous or next page.",
          },
          { key: "Escape", description: "With `range`, cancels a range that has only a start." },
        ],
      },
    },
  },
});

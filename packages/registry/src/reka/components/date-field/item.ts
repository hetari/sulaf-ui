import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "date-field",
  title: "Date Field",
  categories: ["date-time"],
  description:
    "A field to type a date, or a date range with `range`. Each part of the date is edited on its own.",
  dependencies: ["@internationalized/date"],
  meta: {
    docs: {
      whenToUse: [
        "The user types a date that they already know, such as a birthday.",
        "The user types a start date and an end date in one field.",
      ],
      avoid: [
        "Picking a day from a grid: use the shadcn-vue calendar or range-calendar.",
        "Only a time: use time-picker.",
      ],
      anatomy: `<DateField />`,
      dataAttributes: [
        { part: "DateField", name: "data-slot", values: "date-field" },
        { part: "DateField", name: "data-range", values: "present with range" },
        { part: "DateField", name: "data-disabled", values: "present when disabled" },
        { part: "DateField", name: "data-readonly", values: "present when read only" },
        { part: "DateField", name: "data-invalid", values: "present when invalid" },
        { part: "Start date", name: "data-slot", values: "date-field-start" },
        { part: "End date", name: "data-slot", values: "date-field-end" },
        { part: "Date part", name: "data-slot", values: "date-field-segment" },
        { part: "Date part", name: "data-placeholder", values: "present when the part is empty" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/",
        keys: [
          {
            key: "0 to 9",
            description: "Types digits in a part. Focus moves on when the part is full.",
          },
          { key: "Arrow Up / Arrow Down", description: "Adds or takes one in the part." },
          { key: "Arrow Left / Arrow Right", description: "Moves to the previous or next part." },
          { key: "Tab / Shift + Tab", description: "Moves to the next or previous part." },
          { key: "A / P", description: "In the AM/PM part, sets AM or PM." },
          { key: "Backspace", description: "Deletes the last digit of the part." },
        ],
      },
    },
  },
});

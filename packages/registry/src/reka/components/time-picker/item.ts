import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "time-picker",
  title: "Time Picker",
  categories: ["date-time"],
  description:
    "A time or time range field with inline editing and a list to pick from. It uses a 12-hour or 24-hour cycle, based on the locale.",
  meta: {
    docs: {
      whenToUse: [
        "The user types or picks a time of day.",
        "The user sets a start and an end time: add `range`.",
      ],
      anatomy: `<TimePicker>
  <TimePickerLabel />
  <TimePickerInputGroup>
    <TimePickerClear />
    <TimePickerTrigger />
  </TimePickerInputGroup>
  <TimePickerContent>
    <TimePickerHour />
    <TimePickerMinute />
    <TimePickerSecond />
    <TimePickerPeriod />
  </TimePickerContent>
</TimePicker>`,
      dataAttributes: [
        { part: "TimePicker", name: "data-slot", values: "time-picker" },
        { part: "TimePicker", name: "data-disabled", values: "present when disabled" },
        { part: "TimePicker", name: "data-readonly", values: "present when read only" },
        { part: "TimePicker", name: "data-invalid", values: "present when invalid" },
        { part: "TimePickerLabel", name: "data-slot", values: "time-picker-label" },
        { part: "TimePickerInputGroup", name: "data-slot", values: "time-picker-input-group" },
        { part: "TimePickerInputGroup", name: "data-disabled", values: "present when disabled" },
        {
          part: "TimePickerInputGroup",
          name: "data-invalid",
          values: "present when the time is outside `min` and `max`",
        },
        {
          part: "TimePickerInputGroup",
          name: "aria-invalid",
          values: "true when `invalid` is set",
        },
        { part: "TimePickerInputGroup", name: "data-readonly", values: "present when read only" },
        { part: "Field part", name: "data-slot", values: "time-picker-segment" },
        {
          part: "Range field group and lists",
          name: "data-type",
          values: "start | end, with `range`",
        },
        { part: "Field part", name: "data-placeholder", values: "present when the part is empty" },
        { part: "TimePickerTrigger", name: "data-slot", values: "time-picker-trigger" },
        { part: "TimePickerTrigger", name: "data-state", values: "open | closed" },
        {
          part: "TimePickerTrigger",
          name: "data-invalid",
          values: "present when `invalid` is set",
        },
        { part: "TimePickerClear", name: "data-slot", values: "time-picker-clear" },
        { part: "TimePickerContent", name: "data-slot", values: "time-picker-content" },
        { part: "TimePickerContent", name: "data-state", values: "open | closed" },
        { part: "TimePickerContent", name: "data-side", values: "top | right | bottom | left" },
        { part: "TimePickerHour", name: "data-slot", values: "time-picker-hour" },
        { part: "TimePickerMinute", name: "data-slot", values: "time-picker-minute" },
        { part: "TimePickerSecond", name: "data-slot", values: "time-picker-second" },
        { part: "TimePickerPeriod", name: "data-slot", values: "time-picker-period" },
        { part: "List item", name: "data-slot", values: "time-picker-column-item" },
        { part: "List item", name: "data-state", values: "checked | unchecked" },
        { part: "List item", name: "data-highlighted", values: "present when highlighted" },
        { part: "List item", name: "data-disabled", values: "present when out of range" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/",
        keys: [
          {
            key: "0 to 9",
            description: "In a field part, types the digits. A part moves on after two digits.",
          },
          { key: "A / P", description: "In the AM/PM part, sets AM or PM." },
          {
            key: "Arrow Up / Arrow Down",
            description:
              "In a field part, adds or takes one step. In a list, moves to the previous or next item.",
          },
          {
            key: "Arrow Left / Arrow Right",
            description:
              "In the field, moves to the previous or next part. In the open list, moves to the previous or next column.",
          },
          {
            key: "Tab / Shift + Tab",
            description: "Moves between the field parts, the buttons, and the list.",
          },
          {
            key: "Enter / Space",
            description:
              "On the clock button, opens the list. In a list, picks the highlighted item.",
          },
          { key: "Home / End", description: "In a list, moves to the first or last item." },
          { key: "Backspace / Delete", description: "In a field part, clears it." },
          { key: "Escape", description: "Closes the list and returns focus to the button." },
        ],
      },
    },
  },
});

---
title: Month Picker
description: A calendar of the months of a year, to pick one month or a range of months.
new: true
component: true
links:
  Reka UI:
    Month Picker: https://reka-ui.com/docs/components/month-picker
    Month Range Picker: https://reka-ui.com/docs/components/month-range-picker
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/month-picker
---

::component-preview
---

name: month-picker/basic
align: center
customize: true
---

::

`MonthPicker` shows the twelve months of one year. Use it when the answer is a month, such as a billing month or a report period. Add [`multiple`](#monthpicker) to pick several months, or `range` to pick a start and an end month.

The values are `DateValue` objects from [`@internationalized/date`](https://react-spectrum.adobe.com/internationalized/date/). Keep them in `shallowRef`.

## Installation

::install-tabs{item="reka/month-picker"}
::

## Layout

`MonthPicker` draws the header and the grid by itself. Import the parts to change them.

```vue
<script setup lang="ts">
import {
  MonthPicker,
  MonthPickerGrid,
  MonthPickerHeader,
  MonthPickerHeading,
  MonthPickerNext,
  MonthPickerPrev,
} from "@/components/month-picker";
</script>

<template>
  <MonthPicker>
    <MonthPickerHeader>
      <MonthPickerPrev />
      <MonthPickerHeading />
      <MonthPickerNext />
    </MonthPickerHeader>
    <MonthPickerGrid />
  </MonthPicker>
</template>
```

## Examples

### Range

Pick the first month, then the last one. The value is `{ start, end }`.

::component-preview
---

name: month-picker/range
align: center
customize: true
---

::

### Controlled

Bind the value with `v-model`.

::component-preview
---

name: month-picker/controlled
align: center
customize: true
---

::

### Limits and unavailable months

Months outside `minValue` and `maxValue` are disabled. `isMonthUnavailable` crosses out months that the user cannot pick.

::component-preview
---

name: month-picker/limits
align: center
customize: true
---

::

### Custom cell

Use the slot of `MonthPickerGrid` to show more than the month name.

::component-preview
---

name: month-picker/custom-cell
align: center
customize: true
---

::

### In a popover

Put the picker in a shadcn-vue [Popover](https://www.shadcn-vue.com/docs/components/popover) to make a field.

::component-preview
---

name: month-picker/popover
align: center
customize: true
---

::

## API Reference

::api-reference{item="reka/month-picker"}
::

## Accessibility

### Keyboard Interactions

The month grid follows the [WAI-ARIA grid pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/). In right-to-left layouts, the left and right arrows swap.

| Key                        | Description                                                                   |
| -------------------------- | ----------------------------------------------------------------------------- |
| `Tab`                      | Moves between the arrow buttons and the month grid.                           |
| `ArrowLeft` / `ArrowRight` | Moves to the previous or next month.                                          |
| `ArrowUp` / `ArrowDown`    | Moves up or down one row (four months).                                       |
| `Home` / `End`             | Moves to the first or last month of the row.                                  |
| `PageUp` / `PageDown`      | Moves to the previous or next year.                                           |
| `Enter` / `Space`          | Picks the focused month. On an arrow button, shows the previous or next year. |
| `Escape`                   | With `range`, cancels a range that has only a start.                          |

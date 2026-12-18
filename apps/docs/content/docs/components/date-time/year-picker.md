---
title: Year Picker
description: A grid of years. The user picks one year, several years, or a range of years.
new: true
component: true
links:
  Reka UI:
    Year Picker: https://reka-ui.com/docs/components/year-picker
    Year Range Picker: https://reka-ui.com/docs/components/year-range-picker
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/year-picker
---

::component-preview
---

name: year-picker/basic
align: center
customize: true
---

::

`YearPicker` shows a page of years. Use it when the answer is a year, such as a graduation year or a model year. Add [`multiple`](#yearpicker) to pick several years, or `range` to pick a start and an end year.

The values are `DateValue` objects from [`@internationalized/date`](https://react-spectrum.adobe.com/internationalized/date/), and only the year counts. Keep them in `shallowRef`.

## Installation

::install-tabs{item="reka/year-picker"}
::

## Layout

`YearPicker` draws the header and the grid by itself. Import the parts to change them.

```vue
<script setup lang="ts">
import {
  YearPicker,
  YearPickerGrid,
  YearPickerHeader,
  YearPickerHeading,
  YearPickerNext,
  YearPickerPrev,
} from "@/components/year-picker";
</script>

<template>
  <YearPicker>
    <YearPickerHeader>
      <YearPickerPrev />
      <YearPickerHeading />
      <YearPickerNext />
    </YearPickerHeader>
    <YearPickerGrid />
  </YearPicker>
</template>
```

## API Reference

::api-reference{item="reka/year-picker"}
::

## Examples

### Range

Pick the first year, then the last one. The value is `{ start, end }`. `maximumYears` limits how long the range can be.

::component-preview
---

name: year-picker/range
align: center
customize: true
---

::

### Controlled

Bind the value with `v-model`. This demo starts with `multiple` on, so the value is a list.

::component-preview
---

name: year-picker/controlled
align: center
customize: true
---

::

### Limits

Years outside `minValue` and `maxValue` are disabled. `isYearUnavailable` crosses out years that the user cannot pick.

::component-preview
---

name: year-picker/limits
align: center
customize: true
---

::

### Custom cell

Move the parts, and use the slot of `YearPickerGrid` to show more than the year.

::component-preview
---

name: year-picker/custom-cell
align: center
customize: true
---

::

## Accessibility

### Keyboard Interactions

The year grid follows the [WAI-ARIA grid pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/). In right-to-left layouts, the left and right arrows swap.

| Key                        | Description                                                                  |
| -------------------------- | ---------------------------------------------------------------------------- |
| `Tab`                      | Moves between the arrow buttons and the year grid.                           |
| `ArrowLeft` / `ArrowRight` | Moves to the previous or next year.                                          |
| `ArrowUp` / `ArrowDown`    | Moves up or down one row (four years).                                       |
| `Home` / `End`             | Moves to the first or last year of the row.                                  |
| `PageUp` / `PageDown`      | Moves to the previous or next page of years.                                 |
| `Enter` / `Space`          | Picks the focused year. On an arrow button, shows the previous or next page. |
| `Escape`                   | With `range`, cancels a range that has only a start.                         |

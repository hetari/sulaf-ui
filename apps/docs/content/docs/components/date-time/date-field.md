---
title: Date Field
description: A field to type a date or a date range, one part at a time.
new: true
component: true
links:
  Reka UI:
    Date Field: https://reka-ui.com/docs/components/date-field
    Date Range Field: https://reka-ui.com/docs/components/date-range-field
item: reka/date-field
---

::component-preview
---

name: date-field/basic
align: center
customize: true
---

::

`DateField` lets users type a date, one part at a time. Add `range` to take a start date and an end date in the same field. Use it for a date that users already know, such as a birthday. To pick a day from a grid, use a calendar.

## Installation

::install-tabs{item="reka/date-field"}
::

## Layout

Import the component and use it like an input.

```vue
<script setup lang="ts">
import { DateField } from "@/components/date-field";
</script>

<template>
  <DateField />
</template>
```

## API Reference

### DateField

::api-reference{item="reka/date-field"}
::

| Data Attribute    | Value                  |
| :---------------- | :--------------------- |
| `[data-range]`    | Present with `range`   |
| `[data-disabled]` | Present when disabled  |
| `[data-readonly]` | Present when read only |
| `[data-invalid]`  | Present when invalid   |

Each part of the date has `data-slot="date-field-segment"`, and `data-placeholder` while it is empty.

If you change `range`, `granularity`, `hourCycle`, `locale` or `hideTimeZone`, the field is built again. A full date stays, but a half-typed one is lost.

## Examples

### Range

With `range`, the value is a `{ start, end }` pair. A range that ends before it starts is invalid.

::component-preview
---

name: date-field/range
align: center
customize: true
---

::

### Limits and unavailable dates

Set `minValue`, `maxValue` or `isDateUnavailable`. The field still takes such a date, but marks it as invalid. The default slot adds content at the end of the field.

::component-preview
---

name: date-field/limits
align: center
customize: true
---

::

### Date and time

Pass a value or a `placeholder` that has a time, such as `CalendarDateTime`. Without one, the field shows only the date.

::component-preview
---

name: date-field/date-time
align: center
customize: true
---

::

### Locale

Set `locale` to change the order of the parts and the separators.

::component-preview
---

name: date-field/locale
align: center
customize: true
---

::

### In a form

Set `name` to send the value with a native form. A range is sent as `start - end`.

::component-preview
---

name: date-field/form
align: center
customize: true
---

::

## Accessibility

### Keyboard Interactions

Each part follows the [WAI-ARIA spinbutton pattern](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/). Name the field with `aria-labelledby`.

| Key                         | Description                                              |
| :-------------------------- | :------------------------------------------------------- |
| `0` to `9`                  | Types digits in a part. A full part moves focus forward. |
| `Arrow Up`, `Arrow Down`    | Adds or takes one in the part.                           |
| `Arrow Left`, `Arrow Right` | Moves to the previous or next part.                      |
| `Tab`, `Shift` + `Tab`      | Moves to the next or previous part.                      |
| `A`, `P`                    | In the AM/PM part, sets AM or PM.                        |
| `Backspace`                 | Deletes the last digit of the part.                      |

## Notes

### DateField

The order of the parts follows the locale. Values are [`@internationalized/date`](https://react-spectrum.adobe.com/internationalized/date/) objects, not JavaScript `Date` objects.

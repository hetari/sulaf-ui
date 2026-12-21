---
title: Mini Calendar
description: A row of days between two arrows, to pick a day close to today.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
    Toggle Group: https://reka-ui.com/docs/components/toggle-group
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/mini-calendar
---

::component-preview
---

name: mini-calendar/basic
align: center
customize: true
---

::

A mini calendar shows some days in a row, between two arrows that move to other days. Use it to pick a day that is near, such as a delivery slot or an appointment. For a day that is weeks or months away, use a [Calendar](https://www.shadcn-vue.com/docs/components/calendar), or a [Date Field](/docs/components/date-time/date-field) in a form.

## Installation

::install-tabs{item="reka/mini-calendar"}
::

## Layout

`MiniCalendar` shows the arrows and the days by itself. To change them, compose the parts.

```vue
<script setup lang="ts">
import {
  MiniCalendar,
  MiniCalendarDays,
  MiniCalendarNext,
  MiniCalendarPrev,
} from "@/components/mini-calendar";
</script>

<template>
  <MiniCalendar>
    <MiniCalendarPrev />
    <MiniCalendarDays />
    <MiniCalendarNext />
  </MiniCalendar>
</template>
```

The values are `DateValue` objects from [`@internationalized/date`](https://react-spectrum.adobe.com/internationalized/date/). Keep them in `shallowRef`. With server rendering, give `defaultStartDate` a date that is the same on the server and in the browser.

## API Reference

::api-reference{item="reka/mini-calendar"}
::

## Examples

### Controlled

Bind the selected day with `v-model`. If you set a day that is not on screen, the calendar moves to it.

::component-preview
---

name: mini-calendar/controlled
align: center
customize: true
---

::

### Limits and unavailable days

Set `minValue` and `maxValue` to stop the arrows at a first and a last day. Use `isDateDisabled` to turn off some days, such as weekends.

::component-preview
---

name: mini-calendar/limits
align: center
customize: true
---

::

### Custom day

Use the slot of `MiniCalendarDay` to change what a day shows. For small text, use `opacity-70`. `text-muted-foreground` is hard to read on the selected day.

::component-preview
---

name: mini-calendar/custom-day
align: center
customize: true
---

::

### Forms

To send the selected day with a form, set `name` on `MiniCalendarDays`. The form gets the day as `yyyy-mm-dd`.

```vue
<MiniCalendarDays name="delivery" required />
```

## Accessibility

### Keyboard Interactions

The days are [toggle buttons](https://www.w3.org/WAI/ARIA/apg/patterns/button/) in one group. In right-to-left layouts, `ArrowLeft` and `ArrowRight` swap.

| Key                        | Description                                 |
| :------------------------- | :------------------------------------------ |
| `Tab`                      | Moves between the arrows and the days.      |
| `ArrowRight` / `ArrowDown` | Moves to the next day.                      |
| `ArrowLeft` / `ArrowUp`    | Moves to the previous day.                  |
| `Home` / `End`             | Moves to the first or last day on screen.   |
| `Space` / `Enter`          | Picks the focused day, or presses an arrow. |

## Notes

### MiniCalendar

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### MiniCalendarDay

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-state]`    | `"on" \| "off"`       |
| `[data-today]`    | Present on today      |
| `[data-disabled]` | Present when disabled |

---
title: Time Picker
description: A time or time range field with inline editing and a list to pick from. It uses 12 or 24 hours, based on the locale.
new: true
component: true
links:
  Reka UI:
    Time Field: https://reka-ui.com/docs/components/time-field
    Time Range Field: https://reka-ui.com/docs/components/time-range-field
    Listbox: https://reka-ui.com/docs/components/listbox
    Popover: https://reka-ui.com/docs/components/popover
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Label: https://www.shadcn-vue.com/docs/components/label
    Popover: https://www.shadcn-vue.com/docs/components/popover
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
item: reka/time-picker
---

::component-preview
---

name: time-picker/basic
align: center
customize: true
replay: true
---

::

`TimePicker` is a time field that you can type in, with lists to pick from. Use it when the user enters a time of day, or a start and an end time. You edit the hour, the minute, and AM or PM one at a time.

## Installation

::install-tabs{item="reka/time-picker"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  TimePicker,
  TimePickerClear,
  TimePickerContent,
  TimePickerHour,
  TimePickerInputGroup,
  TimePickerLabel,
  TimePickerMinute,
  TimePickerPeriod,
  TimePickerSecond,
  TimePickerTrigger,
} from "@/components/time-picker";
</script>

<template>
  <TimePicker>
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
  </TimePicker>
</template>
```

With `range`, add one list for each end: `<TimePickerHour />` sets the start, and `<TimePickerHour type="end" />` sets the end.

## API Reference

::api-reference{item="reka/time-picker"}
::

## Examples

### Seconds

Add seconds to the field, and a `TimePickerSecond` list.

::component-preview
---

name: time-picker/seconds
align: center
customize: true
replay: true
---

::

### Steps

Set the gap between list items. The arrow keys in the field use the same step.

::component-preview
---

name: time-picker/step
align: center
customize: true
replay: true
---

::

### Hour cycle

Choose 12 or 24 hours yourself, instead of the locale.

::component-preview
---

name: time-picker/hour-cycle
align: center
replay: true
---

::

### Locales

The field and the lists use the digits, the order, and the AM and PM text of the locale.

::component-preview
---

name: time-picker/locales
align: center
replay: true
---

::

### Browser language

The picker does not read the browser language, because the server does not know it. Pass it as `locale` after the page mounts.

::component-preview
---

name: time-picker/user-locale
align: center
replay: true
---

::

### Right to left

Wrap the picker in a Reka [ConfigProvider](https://reka-ui.com/docs/utilities/config-provider) to set `dir` and `locale` for every part.

::component-preview
---

name: time-picker/rtl
align: center
replay: true
---

::

### Minimum and maximum

The lists disable items outside the range, and move a pick inside it. A typed time outside the range marks the field invalid.

::component-preview
---

name: time-picker/min-max
align: center
customize: true
replay: true
---

::

### Time range

`v-model` holds `{ start, end }`. A form gets `HH:mm:ss - HH:mm:ss` once both ends have a time.

::component-preview
---

name: time-picker/range
align: center
customize: true
replay: true
---

::

### Open state

Open and close the list from outside.

::component-preview
---

name: time-picker/open-state
align: center
replay: true
---

::

### Open on focus

The list opens when a part of the field gets focus. Focus stays in the field, so you can keep typing.

::component-preview
---

name: time-picker/open-on-focus
align: center
customize: true
replay: true
---

::

### Click on the field

Open the list when the user clicks the empty space of the field.

::component-preview
---

name: time-picker/group-click-action
align: center
customize: true
replay: true
---

::

### Inline field

Leave out the trigger and the content to get a time field without a list. To keep only some lists, put just those in `TimePickerContent`.

::component-preview
---

name: time-picker/inline
align: center
replay: true
---

::

### Custom column

Give `TimePickerColumn` your own items, such as presets.

::component-preview
---

name: time-picker/custom-column
align: center
replay: true
---

::

### States

Disabled, read only, invalid, and empty.

::component-preview
---

name: time-picker/states
align: center
replay: true
---

::

### Form

Set `name`, and a native form reads the time.

::component-preview
---

name: time-picker/form
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the list opens, closes, and scrolls at once.

::component-preview
---

name: time-picker/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Spinbutton pattern](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/).

| Key                       | Description                                                                                               |
| :------------------------ | :-------------------------------------------------------------------------------------------------------- |
| `0` to `9`                | In a field part, types the digits. A part moves on after two digits.                                      |
| `A`, `P`                  | In the AM/PM part, sets AM or PM.                                                                         |
| `ArrowUp`, `ArrowDown`    | In a field part, adds or takes one step. In a list, moves to the previous or next item.                   |
| `ArrowLeft`, `ArrowRight` | In the field, moves to the previous or next part. In the open list, moves to the previous or next column. |
| `Tab`, `Shift + Tab`      | Moves between the field parts, the buttons, and the list.                                                 |
| `Enter`, `Space`          | On the clock button, opens the list. In a list, picks the highlighted item.                               |
| `Home`, `End`             | In a list, moves to the first or last item.                                                               |
| `Backspace`, `Delete`     | In a field part, clears it.                                                                               |
| `Escape`                  | Closes the list and returns focus to the button.                                                          |

## Notes

### TimePicker

The field is a Reka UI [Time Field](https://reka-ui.com/docs/components/time-field), or a [Time Range Field](https://reka-ui.com/docs/components/time-range-field) with `range`. It follows the locale: the order of the parts, the digits, and a 12-hour or 24-hour cycle. A time is a plain `HH:mm` string, or `HH:mm:ss` with `showSeconds`.

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes `as`, `asChild`, and `class`.

A time stays `""` until every part has a number. If you pick from a list while the field is empty, the other parts start at `0`.

With `range`, each end fills on its own. An end before the start marks the field invalid, and the end lists stop at the start. `allowWrap` turns both off.

| Data Attribute    | Value                    |
| :---------------- | :----------------------- |
| `[data-disabled]` | Present when `disabled`. |
| `[data-readonly]` | Present when `readonly`. |
| `[data-invalid]`  | Present when `invalid`.  |

### TimePickerLabel

Built on top of [Label](https://www.shadcn-vue.com/docs/components/label).

Names the field. A click on it focuses the first part. It takes `as`, `asChild`, and `class`.

### TimePickerInputGroup

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

The field. It draws the editable parts. Put `TimePickerClear` and `TimePickerTrigger` in its slot, which sits at the end. It takes `as`, `asChild`, and `class`. Other attributes go to the Reka field.

The list opens next to this element, not next to the button.

| Data Attribute    | Value                                             |
| :---------------- | :------------------------------------------------ |
| `[data-disabled]` | Present when `disabled`.                          |
| `[data-readonly]` | Present when `readonly`.                          |
| `[data-invalid]`  | Present when the time is outside `min` and `max`. |

With `range`, the parts of each end sit in a group with `[data-type="start"]` or `[data-type="end"]`.

### Field part

One editable part of `TimePickerInputGroup`, such as the hour.

| Data Attribute       | Value                                             |
| :------------------- | :------------------------------------------------ |
| `[data-placeholder]` | Present when the part is empty.                   |
| `[data-disabled]`    | Present when `disabled`.                          |
| `[data-invalid]`     | Present when the time is outside `min` and `max`. |

### TimePickerTrigger

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button) and [Popover](https://www.shadcn-vue.com/docs/components/popover).

Opens the list. Its default slot holds a clock icon. Set `aria-label` to change its name, `Select time`.

| Data Attribute   | Value                   |
| :--------------- | :---------------------- |
| `[data-state]`   | `"open" \| "closed"`    |
| `[data-invalid]` | Present when `invalid`. |

### TimePickerClear

A [Button](https://www.shadcn-vue.com/docs/components/button) that clears the time, or both ends of a range. It shows only when the field has a time, and moves focus to the field. It takes the same props as `TimePickerTrigger`. Its name is `Clear time`.

### TimePickerContent

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

The list. It takes all the [Reka UI content props](https://reka-ui.com/docs/components/popover#content), such as `side`, `align`, and `sideOffset`. Put the columns inside, in the order that you want them.

The list stays open after a pick, so you can pick the hour and then the minute.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-align]` | `"start" \| "center" \| "end"`           |

### TimePickerHour, TimePickerMinute, TimePickerSecond, TimePickerPeriod

One column each. They take `as`, `asChild`, and `class`. Items out of range are disabled.

| Data Attribute | Value                             |
| :------------- | :-------------------------------- |
| `[data-type]`  | `"start" \| "end"`, with `range`. |

`TimePickerHour` shows `1` to `12` in a 12-hour cycle, and `00` to `23` in a 24-hour cycle. `TimePickerPeriod` renders only in a 12-hour cycle.

### TimePickerColumn

Built on top of [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area).

The list that the four columns use. Use it to make your own column.

### List item

One value in a column.

| Data Attribute       | Value                      |
| :------------------- | :------------------------- |
| `[data-state]`       | `"checked" \| "unchecked"` |
| `[data-highlighted]` | Present when highlighted.  |
| `[data-disabled]`    | Present when out of range. |

### Types and functions

#### Functions

| Function               | Returns                 | Description                         |
| :--------------------- | :---------------------- | :---------------------------------- |
| `useTimePickerContext` | `TimePickerRootContext` | Call it in a child of `TimePicker`. |

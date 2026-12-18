---
title: Time Picker
description: A time field with inline editing and a list to pick from. It uses 12 or 24 hours, based on the locale.
new: true
component: true
links:
  Reka UI:
    Time Field: https://reka-ui.com/docs/components/time-field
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

`TimePicker` is a time field that you can type in, with a list to pick from. Each part of the time (hour, minute, AM or PM) is its own editable part. The clock button opens a list for each part.

The field is a Reka UI [Time Field](https://reka-ui.com/docs/components/time-field). It follows the locale: the order of the parts, the digits, and a 12-hour or 24-hour cycle. The value is a plain `HH:mm` string, or `HH:mm:ss` with `showSeconds`.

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

## API Reference

### TimePicker

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes `as`, `asChild`, and `class`.

| Prop                    | Type                | Default   | Description                                                                     |
| :---------------------- | :------------------ | :-------- | :------------------------------------------------------------------------------ |
| `modelValue`            | `string`            | —         | Time as `HH:mm` or `HH:mm:ss`, 24-hour. `""` for no time. Use with `v-model`.   |
| `defaultValue`          | `string`            | `""`      | Time at start.                                                                  |
| `open`                  | `boolean`           | —         | Open state of the list. Use with `v-model:open`.                                |
| `defaultOpen`           | `boolean`           | `false`   | Open state at start.                                                            |
| `openOnFocus`           | `boolean`           | `false`   | Opens the list when a part of the field gets focus.                             |
| `inputGroupClickAction` | `"focus" \| "open"` | `"focus"` | What a click on the empty space of the field does.                              |
| `min`                   | `string`            | —         | Earliest time, as `HH:mm` or `HH:mm:ss`.                                        |
| `max`                   | `string`            | —         | Latest time, as `HH:mm` or `HH:mm:ss`.                                          |
| `hourStep`              | `number`            | `1`       | Hours between two items of the list.                                            |
| `minuteStep`            | `number`            | `1`       | Minutes between two items of the list.                                          |
| `secondStep`            | `number`            | `1`       | Seconds between two items of the list.                                          |
| `showSeconds`           | `boolean`           | `false`   | Adds a seconds part. The value then has seconds.                                |
| `hourCycle`             | `12 \| 24`          | —         | 12 or 24 hours. Without it, the locale decides.                                 |
| `locale`                | `string`            | —         | Locale, such as `en-US`. Without it, the Reka `ConfigProvider` locale, or `en`. |
| `name`                  | `string`            | —         | Name of the hidden input. It sends `HH:mm:ss`.                                  |
| `disabled`              | `boolean`           | `false`   | Stops all input.                                                                |
| `readonly`              | `boolean`           | `false`   | Shows the time, and stops edits.                                                |
| `required`              | `boolean`           | `false`   | The hidden input is required.                                                   |
| `invalid`               | `boolean`           | `false`   | Marks the field as invalid. A time outside `min` and `max` is invalid too.      |
| `disableAnimation`      | `boolean`           | `false`   | Turns all animation off. Reduced motion is followed even when this is `false`.  |

| Emit                | Payload   | Description                |
| :------------------ | :-------- | :------------------------- |
| `update:modelValue` | `string`  | The time changed.          |
| `update:open`       | `boolean` | The list opened or closed. |

| Slot      | Props                            |
| :-------- | :------------------------------- |
| `default` | `value: string`, `open: boolean` |

The value stays `""` until every part has a number. If you pick from a list while the field is empty, the other parts start at `0`.

The locale picks the cycle. The default locale is `en`, which is 12-hour. The browser language is not read, because the server does not know it. See **Browser language**.

| Data Attribute    | Value                    |
| :---------------- | :----------------------- |
| `[data-disabled]` | Present when `disabled`. |
| `[data-readonly]` | Present when `readonly`. |
| `[data-invalid]`  | Present when `invalid`.  |

### TimePickerLabel

Built on top of [Label](https://www.shadcn-vue.com/docs/components/label).

It names the field. A click on it focuses the first part. It takes `as`, `asChild`, and `class`.

### TimePickerInputGroup

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

The field. It draws the editable parts, and puts its slot after them, at the end. Use the slot for `TimePickerClear` and `TimePickerTrigger`. It takes `as`, `asChild`, and `class`. Other attributes go to the Reka Time Field.

The list opens next to this element, not next to the button.

| Data Attribute    | Value                                             |
| :---------------- | :------------------------------------------------ |
| `[data-disabled]` | Present when `disabled`.                          |
| `[data-readonly]` | Present when `readonly`.                          |
| `[data-invalid]`  | Present when the time is outside `min` and `max`. |

### Field part

One editable part of `TimePickerInputGroup`, such as the hour.

| Data Attribute       | Value                                             |
| :------------------- | :------------------------------------------------ |
| `[data-placeholder]` | Present when the part is empty.                   |
| `[data-disabled]`    | Present when `disabled`.                          |
| `[data-invalid]`     | Present when the time is outside `min` and `max`. |

### TimePickerTrigger

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button) and [Popover](https://www.shadcn-vue.com/docs/components/popover).

Opens the list. Its default slot holds a clock icon. It has an `aria-label`. Change it for another language.

| Prop      | Type             | Default     | Description            |
| :-------- | :--------------- | :---------- | :--------------------- |
| `variant` | Button `variant` | `"ghost"`   | Button style.          |
| `size`    | Button `size`    | `"icon-xs"` | Button size.           |
| `class`   | `string`         | —           | Classes on the button. |

| Data Attribute   | Value                   |
| :--------------- | :---------------------- |
| `[data-state]`   | `"open" \| "closed"`    |
| `[data-invalid]` | Present when `invalid`. |

### TimePickerClear

A [Button](https://www.shadcn-vue.com/docs/components/button) that clears the time. It shows only when the field has a time. It takes the same props as `TimePickerTrigger`.

### TimePickerContent

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

The list. It takes all the [Reka UI content props](https://reka-ui.com/docs/components/popover#content), such as `side`, `align`, and `sideOffset`. Put the columns inside, in the order that you want them.

| Prop    | Type     | Default   | Description             |
| :------ | :------- | :-------- | :---------------------- |
| `align` | `string` | `"start"` | Alignment to the field. |
| `class` | `string` | —         | Classes on the list.    |

The list stays open after a pick, so you can pick the hour and then the minute.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-align]` | `"start" \| "center" \| "end"`           |

### TimePickerHour, TimePickerMinute, TimePickerSecond, TimePickerPeriod

One column each. They take `as`, `asChild`, and `class`. Items out of range are disabled.

`TimePickerHour` shows `1` to `12` in a 12-hour cycle, and `00` to `23` in a 24-hour cycle. `TimePickerPeriod` renders only in a 12-hour cycle.

### TimePickerColumn

Built on top of [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area).

The list that the four columns use. Use it to make your own column.

| Prop         | Type                     | Default | Description                                           |
| :----------- | :----------------------- | :------ | :---------------------------------------------------- |
| `items`      | `TimePickerColumnItem[]` | —       | The items. Each has `value`, `label`, and `disabled`. |
| `modelValue` | `number \| string`       | —       | Value of the selected item.                           |
| `label`      | `string`                 | —       | Name of the list for screen readers.                  |
| `class`      | `string`                 | —       | Classes on the list.                                  |

| Emit                | Payload            | Description         |
| :------------------ | :----------------- | :------------------ |
| `update:modelValue` | `number \| string` | An item was picked. |

### List item

One value in a column.

| Data Attribute       | Value                      |
| :------------------- | :------------------------- |
| `[data-state]`       | `"checked" \| "unchecked"` |
| `[data-highlighted]` | Present when highlighted.  |
| `[data-disabled]`    | Present when out of range. |

#### Functions

| Function               | Returns                 | Description                         |
| :--------------------- | :---------------------- | :---------------------------------- |
| `useTimePickerContext` | `TimePickerRootContext` | Call it in a child of `TimePicker`. |

#### Exported types

| Name                                                                                             | Shape                                                         | Description                       |
| :----------------------------------------------------------------------------------------------- | :------------------------------------------------------------ | :-------------------------------- |
| `TimePickerProps`                                                                                | `PrimitiveProps` and the props above                          | See **TimePicker**.               |
| `TimePickerEmits`                                                                                | `{ "update:modelValue", "update:open" }`                      | See **TimePicker**.               |
| `TimePickerValue`                                                                                | `string`                                                      | `HH:mm` or `HH:mm:ss`.            |
| `TimePickerHourCycle`                                                                            | `12 \| 24`                                                    | Value of `hourCycle`.             |
| `TimePickerGroupClickAction`                                                                     | `"focus" \| "open"`                                           | Value of `inputGroupClickAction`. |
| `TimePickerPart`                                                                                 | `"hour" \| "minute" \| "second" \| "period"`                  | A part of the time.               |
| `TimePickerPeriodValue`                                                                          | `"AM" \| "PM"`                                                | Value of the period.              |
| `TimePickerPartProps`                                                                            | `{ as, asChild, class }`                                      | Props of the parts and columns.   |
| `TimePickerLabelProps`                                                                           | `{ as, asChild, class }`                                      | See **TimePickerLabel**.          |
| `TimePickerInputGroupProps`                                                                      | `{ as, asChild, class }`                                      | See **TimePickerInputGroup**.     |
| `TimePickerTriggerProps`                                                                         | `{ variant, size, as, asChild, class }`                       | See **TimePickerTrigger**.        |
| `TimePickerClearProps`                                                                           | `{ variant, size, as, asChild, class }`                       | See **TimePickerClear**.          |
| `TimePickerContentProps`                                                                         | `PopoverContentProps` and `class`                             | See **TimePickerContent**.        |
| `TimePickerContentEmits`                                                                         | `PopoverContentEmits`                                         | See **TimePickerContent**.        |
| `TimePickerHourProps`, `TimePickerMinuteProps`, `TimePickerSecondProps`, `TimePickerPeriodProps` | `TimePickerPartProps`                                         | Props of the columns.             |
| `TimePickerColumnProps`                                                                          | `{ items, modelValue, label, as, asChild, class }`            | See **TimePickerColumn**.         |
| `TimePickerColumnEmits`                                                                          | `{ "update:modelValue" }`                                     | See **TimePickerColumn**.         |
| `TimePickerColumnItem`                                                                           | `{ value, label, disabled }`                                  | One item of a column.             |
| `TimePickerRootContext`                                                                          | `{ value, open, hourCycle, setPart, setValue, setOpen, ... }` | State shared by all the parts.    |

### Package exports

```typescript
import {
  TimePicker,
  TimePickerClear,
  TimePickerColumn,
  TimePickerContent,
  TimePickerHour,
  TimePickerInputGroup,
  TimePickerLabel,
  TimePickerMinute,
  TimePickerPeriod,
  TimePickerSecond,
  TimePickerTrigger,
  useTimePickerContext,
} from "@/components/time-picker";

export type {
  TimePickerClearProps,
  TimePickerColumnEmits,
  TimePickerColumnItem,
  TimePickerColumnProps,
  TimePickerContentEmits,
  TimePickerContentProps,
  TimePickerEmits,
  TimePickerGroupClickAction,
  TimePickerHourCycle,
  TimePickerHourProps,
  TimePickerInputGroupProps,
  TimePickerLabelProps,
  TimePickerMinuteProps,
  TimePickerPart,
  TimePickerPartProps,
  TimePickerPeriodProps,
  TimePickerPeriodValue,
  TimePickerProps,
  TimePickerRootContext,
  TimePickerSecondProps,
  TimePickerTriggerProps,
  TimePickerValue,
} from "@/components/time-picker";
```

## Examples

### Seconds

Set `show-seconds` to add a seconds part and a `TimePickerSecond` list.

::component-preview
---

name: time-picker/seconds
align: center
customize: true
replay: true
---

::

### Steps

Use `hour-step`, `minute-step`, and `second-step` to set the gap between the items of each list. The arrow keys in the field use the same steps.

::component-preview
---

name: time-picker/step
align: center
customize: true
replay: true
---

::

### Hour cycle

The locale picks 12 or 24 hours. Set `hour-cycle` to choose for yourself. `TimePickerPeriod` renders only in a 12-hour cycle.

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

Pass `navigator.language` to follow the language of the browser. Wait for the client, so the server and client HTML match.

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

The lists disable items outside `min` and `max`. A list pick is moved inside the range. A time that you type outside the range marks the field invalid.

::component-preview
---

name: time-picker/min-max
align: center
customize: true
replay: true
---

::

### Time range

Use one picker as the limit of the other.

::component-preview
---

name: time-picker/range
align: center
replay: true
---

::

### Open state

Use `v-model:open` to open and close the list from outside.

::component-preview
---

name: time-picker/open-state
align: center
replay: true
---

::

### Open on focus

Set `open-on-focus` to open the list when a part of the field gets focus. Focus stays in the field.

::component-preview
---

name: time-picker/open-on-focus
align: center
customize: true
replay: true
---

::

### Click on the field

Set `input-group-click-action` to `open` to open the list when a user clicks the empty space of the field. The default is `focus`.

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

`TimePickerColumn` is the list that the other columns use. Give it your own items, such as presets.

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

The picker adds a hidden input when you set `name`. It sends the time as `HH:mm:ss`.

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
| `Backspace`, `Delete`     | In a field part, clears it.                                                                               |
| `Escape`                  | Closes the list and returns focus to the button.                                                          |

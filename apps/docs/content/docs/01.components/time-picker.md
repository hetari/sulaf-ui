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
    Primitive: https://reka-ui.com/docs/utilities/primitive
    ConfigProvider: https://reka-ui.com/docs/utilities/config-provider
    useDirection: https://reka-ui.com/docs/utilities/use-direction
    useForwardExpose: https://reka-ui.com/docs/utilities/use-forward-expose
    useForwardProps: https://reka-ui.com/docs/utilities/use-forward-props
    useId: https://reka-ui.com/docs/utilities/use-id
    useLocale: https://reka-ui.com/docs/utilities/use-locale
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Label: https://www.shadcn-vue.com/docs/components/label
    Popover: https://www.shadcn-vue.com/docs/components/popover
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveomit/
    tryOnMounted: https://vueuse.org/shared/tryOnMounted/
    useDateFormat: https://vueuse.org/core/useDateFormat/
    useMounted: https://vueuse.org/core/useMounted/
    useNavigatorLanguage: https://vueuse.org/core/useNavigatorLanguage/
    useNow: https://vueuse.org/core/useNow/
    usePreferredReducedMotion: https://vueuse.org/core/usePreferredReducedMotion/
    useVModel: https://vueuse.org/core/useVModel/
  Internationalized Date:
    Time: https://react-spectrum.adobe.com/internationalized/date/Time.html
item: reka/time-picker
---

::component-preview
---

name: time-picker/basic
align: center
customize: true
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

::item-docs{name="reka/time-picker"}
::

### TimePicker

It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`.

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
| `class`                 | `string`            | —         | Classes on the root.                                                            |

| Emit                | Payload   | Description                |
| :------------------ | :-------- | :------------------------- |
| `update:modelValue` | `string`  | The time changed.          |
| `update:open`       | `boolean` | The list opened or closed. |

| Slot      | Props                            |
| :-------- | :------------------------------- |
| `default` | `value: string`, `open: boolean` |

The value stays `""` until every part has a number. If you pick from a list while the field is empty, the other parts start at `0`.

The locale picks the cycle. Without `locale`, the cycle follows the Reka [ConfigProvider](https://reka-ui.com/docs/utilities/config-provider) locale, and the default is `en`, which is 12-hour. The browser language is not read by default, because the server does not know it. See the **Browser language** example.

### TimePickerLabel

A shadcn-vue [Label](https://www.shadcn-vue.com/docs/components/label). It names the field. A click on it focuses the first part. It takes `as`, `asChild`, and `class`.

### TimePickerInputGroup

The field. It draws the editable parts, and puts its slot after them, at the end. Use the slot for `TimePickerClear` and `TimePickerTrigger`. It takes `as`, `asChild`, and `class`. Other attributes go to the Reka Time Field.

The list opens next to this element, not next to the button.

### TimePickerTrigger

A shadcn-vue [Button](https://www.shadcn-vue.com/docs/components/button) that opens the list. Its default slot holds a clock icon. It has an `aria-label`. Change it for another language.

| Prop      | Type             | Default     | Description            |
| :-------- | :--------------- | :---------- | :--------------------- |
| `variant` | Button `variant` | `"ghost"`   | Button style.          |
| `size`    | Button `size`    | `"icon-xs"` | Button size.           |
| `class`   | `string`         | —           | Classes on the button. |

### TimePickerClear

A button that clears the time. It shows only when the field has a time. It takes the same props as `TimePickerTrigger`.

### TimePickerContent

The list. It is a shadcn-vue [Popover](https://www.shadcn-vue.com/docs/components/popover) content. It takes all the [Reka UI Popover content props](https://reka-ui.com/docs/components/popover#content), such as `side`, `align`, and `sideOffset`. Put the columns inside, in the order that you want them.

| Prop    | Type     | Default   | Description             |
| :------ | :------- | :-------- | :---------------------- |
| `align` | `string` | `"start"` | Alignment to the field. |
| `class` | `string` | —         | Classes on the list.    |

In a list, use Arrow Up and Arrow Down to move, and Enter to pick. Arrow Left and Arrow Right move between the columns. The list stays open after a pick, so you can pick the hour and then the minute.

### TimePickerHour, TimePickerMinute, TimePickerSecond, TimePickerPeriod

One column each. They take `as`, `asChild`, and `class`. Items out of range are disabled.

`TimePickerHour` shows `1` to `12` in a 12-hour cycle, and `00` to `23` in a 24-hour cycle. `TimePickerPeriod` renders only in a 12-hour cycle.

### TimePickerColumn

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
---

::

### Steps

Use `hour-step`, `minute-step`, and `second-step` to set the gap between the items of each list. The arrow keys in the field use the same steps.

::component-preview
---

name: time-picker/step
align: center
customize: true
---

::

### Hour cycle

The locale picks 12 or 24 hours. Set `hour-cycle` to choose for yourself. `TimePickerPeriod` renders only in a 12-hour cycle.

::component-preview
---

name: time-picker/hour-cycle
align: center
---

::

### Locales

The field and the lists use the digits, the order, and the AM and PM text of the locale.

::component-preview
---

name: time-picker/locales
align: center
---

::

### Browser language

Pass `navigator.language` to follow the language of the browser. Wait for the client, so the server and client HTML match.

::component-preview
---

name: time-picker/user-locale
align: center
---

::

### Right to left

Wrap the picker in a Reka [ConfigProvider](https://reka-ui.com/docs/utilities/config-provider) to set `dir` and `locale` for every part.

::component-preview
---

name: time-picker/rtl
align: center
---

::

### Minimum and maximum

The lists disable items outside `min` and `max`. A list pick is moved inside the range. A time that you type outside the range marks the field invalid.

::component-preview
---

name: time-picker/min-max
align: center
customize: true
---

::

### Time range

Use one picker as the limit of the other.

::component-preview
---

name: time-picker/range
align: center
---

::

### Controlled

Use `v-model` to read and set the time. The value is an `HH:mm` string, so you can compare it as text.

::component-preview
---

name: time-picker/controlled
align: center
---

::

### Open state

Use `v-model:open` to open and close the list from outside.

::component-preview
---

name: time-picker/open-state
align: center
---

::

### Open on focus

Set `open-on-focus` to open the list when a part of the field gets focus. Focus stays in the field.

::component-preview
---

name: time-picker/open-on-focus
align: center
customize: true
---

::

### Click on the field

Set `input-group-click-action` to `open` to open the list when a user clicks the empty space of the field. The default is `focus`.

::component-preview
---

name: time-picker/group-click-action
align: center
customize: true
---

::

### Inline field

Leave out the trigger and the content to get a time field without a list.

::component-preview
---

name: time-picker/inline
align: center
---

::

### Hours and minutes

Put only the lists that you need in `TimePickerContent`.

::component-preview
---

name: time-picker/hour-minute
align: center
---

::

### Custom column

`TimePickerColumn` is the list that the other columns use. Give it your own items, such as presets.

::component-preview
---

name: time-picker/custom-column
align: center
---

::

### States

Disabled, read only, invalid, and empty.

::component-preview
---

name: time-picker/states
align: center
---

::

### Form

The picker adds a hidden input when you set `name`. It sends the time as `HH:mm:ss`.

::component-preview
---

name: time-picker/form
align: center
---

::

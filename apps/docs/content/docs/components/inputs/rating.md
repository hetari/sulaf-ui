---
title: Rating
description: A star rating input with half values, keyboard support and an animated pop.
new: true
component: true
links:
  Reka UI:
    Rating: https://reka-ui.com/docs/components/rating
item: reka/rating
---

::component-preview
---

name: rating/basic
align: center
customize: true
replay: true
---

::

`Rating` lets people give a score with stars. A click or a tap makes the chosen stars pop, one after another. Use it for reviews and feedback forms.

## Installation

::install-tabs{item="reka/rating"}
::

## Layout

Import the component.

```vue
<script setup lang="ts">
import { Rating } from "@/components/rating";
</script>

<template>
  <Rating />
</template>
```

## API Reference

### Rating

| Prop               | Type                                        | Default          | Description                                                             |
| :----------------- | :------------------------------------------ | :--------------- | :---------------------------------------------------------------------- |
| `modelValue`       | `number`                                    | —                | The rating. Use `v-model`.                                              |
| `defaultValue`     | `number`                                    | —                | The start rating when you do not use `v-model`.                         |
| `length`           | `number`                                    | `5`              | How many icons to show.                                                 |
| `step`             | `1 \| 0.5 \| 0.25 \| 0.1`                   | `1`              | The smallest part of an icon that the user can pick.                    |
| `hoverable`        | `boolean`                                   | `true`           | Previews the rating under the pointer.                                  |
| `clearable`        | `boolean`                                   | `false`          | Picking the current value again sets it to `0`.                         |
| `disabled`         | `boolean`                                   | `false`          | Blocks changes.                                                         |
| `required`         | `boolean`                                   | `false`          | With `name`, the form does not send until there is a value. `0` counts. |
| `name`             | `string`                                    | —                | Name sent with a form.                                                  |
| `orientation`      | `"horizontal" \| "vertical"`                | `"horizontal"`   | Which arrow keys move the value. The layout does not change.            |
| `loop`             | `boolean`                                   | `true`           | Lets arrow keys go from the last step to the first, and back.           |
| `dir`              | `"ltr" \| "rtl"`                            | —                | Text direction.                                                         |
| `itemLabel`        | `(value: number, length: number) => string` | `"3 of 5"` style | Accessible name of each step. Change it to translate the text.          |
| `disableAnimation` | `boolean`                                   | `false`          | Turns all animation off. Reduced motion is followed even when `false`.  |
| `class`            | `string`                                    | —                | Classes on the root. Set the size and color here.                       |
| `as`               | `AsTag \| Component`                        | `"div"`          | Element or component to render.                                         |

| Event               | Payload  | Description         |
| :------------------ | :------- | :------------------ |
| `update:modelValue` | `number` | The rating changed. |

| Slot   | Props          | Description                                   |
| :----- | :------------- | :-------------------------------------------- |
| `icon` | `item: number` | The icon at this position. A star by default. |

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-state]`       | `"active"` on filled steps   |
| `[data-disabled]`    | Present when disabled        |
| `[data-orientation]` | `"horizontal" \| "vertical"` |

### Exported types

| Name          | Shape                     | Description         |
| :------------ | :------------------------ | :------------------ |
| `RatingProps` | Props above               | Props of `Rating`.  |
| `RatingEmits` | `{ "update:modelValue" }` | Events of `Rating`. |

### Package exports

```typescript
import { Rating } from "@/components/rating";

export type { RatingEmits, RatingProps } from "@/components/rating";
```

## Examples

### Half values

Set `step` to `0.5` to let users pick half a star.

::component-preview
---

name: rating/half
align: center
customize: true
replay: true
---

::

### Controlled

Bind the value with `v-model`. This demo is `clearable`, so click the current value again to reset it.

::component-preview
---

name: rating/controlled
align: center
customize: true
replay: true
---

::

### Form

Set `name` to send the rating with a form. This demo is also `required`. Press **Send** with no stars, and the browser stops it.

::component-preview
---

name: rating/form
align: center
customize: true
replay: true
---

::

### Custom icon

Use the `icon` slot to change the shape, and `class` to change the size and color.

::component-preview
---

name: rating/icon
align: center
customize: true
replay: true
---

::

### No animation

By default, stars grow in as they fill, and a click pops them. Keyboard changes do not pop. With `disableAnimation`, the stars change at once.

::component-preview
---

name: rating/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Radio Group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/). Each step is one radio. Give the rating an `aria-label` that says what it rates.

| Key                       | Description                                                             |
| :------------------------ | :---------------------------------------------------------------------- |
| `Tab`                     | Moves focus to the rating.                                              |
| `ArrowRight`, `ArrowLeft` | Moves one step and selects it. With `loop`, wraps at both ends.         |
| `ArrowDown`, `ArrowUp`    | With `orientation="vertical"`, these replace the left and right arrows. |
| `Space`                   | Selects the focused step.                                               |
| `Home`, `End`             | Moves focus to the first or last step.                                  |

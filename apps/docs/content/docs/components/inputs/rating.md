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

::api-reference{item="reka/rating"}
::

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

## Notes

### Rating

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-state]`       | `"active"` on filled steps   |
| `[data-disabled]`    | Present when disabled        |
| `[data-orientation]` | `"horizontal" \| "vertical"` |

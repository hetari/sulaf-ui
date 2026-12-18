---
title: Angle Slider
description: A circular slider to pick angles or ranges with mouse, touch or keyboard.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
    ConfigProvider: https://reka-ui.com/docs/utilities/config-provider
item: reka/angle-slider
---

::component-preview
---

name: angle-slider/basic
align: center
customize: true
replay: true
---

::

`AngleSlider` is a dial for values on a circle, such as a rotation or a direction. Use one thumb for a value, or two for a range. Press or drag anywhere on the dial, or use the keyboard.

## Installation

::install-tabs{item="reka/angle-slider"}
::

## Layout

Import the parts and compose them together. Add one `AngleSliderThumb` for each value.

```vue
<script setup lang="ts">
import {
  AngleSlider,
  AngleSliderRange,
  AngleSliderThumb,
  AngleSliderTrack,
  AngleSliderValue,
} from "@/components/angle-slider";
</script>

<template>
  <AngleSlider>
    <AngleSliderTrack>
      <AngleSliderRange />
    </AngleSliderTrack>
    <AngleSliderThumb />
    <AngleSliderValue />
  </AngleSlider>
</template>
```

## API Reference

::api-reference{item="reka/angle-slider"}
::

## Notes

### AngleSlider

The default slot gives `modelValue`.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### AngleSliderTrack

The ring. Put `AngleSliderRange` inside it. `class` styles the rail.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### AngleSliderRange

The filled arc. With one thumb it starts at `min`. With more, it goes from the first value to the last.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### AngleSliderThumb

Pass `aria-label` to name the value, such as `Rotation`.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### AngleSliderValue

The default slot gives `modelValue`, so you can format the text.

## Examples

### Controlled

Bind the values with `v-model` and set them from your own buttons.

::component-preview
---

name: angle-slider/controlled
align: center
customize: true
replay: true
---

::

### Range

Two thumbs select a range of angles, with a smallest gap between them.

::component-preview
---

name: angle-slider/range
align: center
customize: true
replay: true
---

::

### Partial arc

Set the start and end angles to leave a gap at the bottom.

::component-preview
---

name: angle-slider/arc
align: center
customize: true
replay: true
---

::

### Themes

Color the parts with classes.

::component-preview
---

name: angle-slider/theme
align: center
customize: true
replay: true
---

::

### Form

Give the slider a name to submit it with a form.

::component-preview
---

name: angle-slider/form
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the thumb and its arc jump to a new value. Drags and keys move them at once in both cases.

::component-preview
---

name: angle-slider/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

Each thumb is a `slider` and a separate tab stop. It follows the [WAI-ARIA slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/).

- Name each thumb with `aria-label`. Without one, the name is `Angle`, `Start angle` or `End angle`.
- With several thumbs, `aria-valuemin` and `aria-valuemax` of each one stop at its neighbors.
- A screen reader reads the plain number. To add a unit, pass `aria-valuetext`, such as `90 degrees`.

### Keyboard

| Key                 | Action                                                             |
| :------------------ | :----------------------------------------------------------------- |
| Arrow keys          | Change the focused value by one step.                              |
| Shift + Arrow keys  | Change the focused value by ten steps.                             |
| Page Up / Page Down | Change the focused value by ten steps.                             |
| Home                | Moves the focused thumb to the minimum, or to the thumb before it. |
| End                 | Moves the focused thumb to the maximum, or to the thumb after it.  |
| Tab / Shift + Tab   | Moves between the thumbs.                                          |

Up and Page Up always raise the value. With `dir="rtl"` or `inverted`, the left and right arrow keys swap.

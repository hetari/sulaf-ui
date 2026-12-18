---
title: Compare Slider
description: A draggable divider that compares two images or blocks.
new: true
component: true
links:
  Reka UI:
    Slider: https://reka-ui.com/docs/components/slider
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/compare-slider
---

::component-preview
---

name: compare-slider/basic
align: center
customize: true
replay: true
---

::

`CompareSlider` puts two layers on top of each other with a draggable divider between them. Use it for before and after photos or two designs.

## Installation

::install-tabs{item="reka/compare-slider"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  CompareSlider,
  CompareSliderAfter,
  CompareSliderBefore,
  CompareSliderHandle,
  CompareSliderLabel,
} from "@/components/compare-slider";
</script>

<template>
  <CompareSlider>
    <CompareSliderBefore>
      <CompareSliderLabel />
    </CompareSliderBefore>
    <CompareSliderAfter>
      <CompareSliderLabel />
    </CompareSliderAfter>
    <CompareSliderHandle />
  </CompareSlider>
</template>
```

## API Reference

::api-reference{item="reka/compare-slider"}
::

## Notes

### CompareSlider

The root has a 16:9 ratio and the full width. Set another size with `class`.

The default slot gives `modelValue`.

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |
| `[data-disabled]`    | Present when disabled        |

### CompareSliderBefore and CompareSliderAfter

The two layers. An `img` directly inside fills the layer. "Before" is on the start side, or on top in a vertical slider.

### CompareSliderHandle

The divider line and its grip. Use the default slot to draw your own grip, and `class` to style the line. It takes the props of the Reka [SliderThumb](https://reka-ui.com/docs/components/slider#thumb).

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |
| `[data-disabled]`    | Present when disabled        |

### CompareSliderLabel

A tag in the corner of its layer. Put it inside `CompareSliderBefore` or `CompareSliderAfter`. The default slot replaces the text "Before" or "After". It takes `as` and `asChild`.

## Examples

### Vertical

Stack the two layers. This suits tall images and screenshots.

::component-preview
---

name: compare-slider/vertical
align: center
customize: true
replay: true
---

::

### Controlled

Bind the position with `v-model` and set it from your own buttons.

::component-preview
---

name: compare-slider/controlled
align: center
customize: true
replay: true
---

::

### Custom content

Compare any content, not only images, and draw your own grip.

::component-preview
---

name: compare-slider/custom
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the divider jumps to the new position at once.

::component-preview
---

name: compare-slider/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/) pattern.

| Key                 | Description                     |
| :------------------ | :------------------------------ |
| Arrow keys          | Moves the divider by one step.  |
| Shift + Arrow keys  | Moves the divider by ten steps. |
| Page Up / Page Down | Moves the divider by ten steps. |
| Home                | Moves the divider to the start. |
| End                 | Moves the divider to the end.   |

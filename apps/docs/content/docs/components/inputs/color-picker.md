---
title: Color Picker
description: Pick a color as a hex string, in a popover, with Reka UI color parts.
new: true
component: true
links:
  Reka UI:
    Color Area: https://reka-ui.com/docs/components/color-area
    Color Slider: https://reka-ui.com/docs/components/color-slider
    Color Field: https://reka-ui.com/docs/components/color-field
    Color Swatch: https://reka-ui.com/docs/components/color-swatch
    Popover: https://reka-ui.com/docs/components/popover
  shadcn-vue:
    Popover: https://www.shadcn-vue.com/docs/components/popover
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/color-picker
---

::component-preview
---

name: color-picker/basic
customize: true
replay: true
---

::

`ColorPicker` lets people choose a color in a popover. Use it for themes, labels and design tools. `v-model` is a hex string.

## Installation

::install-tabs{item="reka/color-picker"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { ColorPicker, ColorPickerTrigger, ColorPickerContent } from "@/components/color-picker";
</script>

<template>
  <ColorPicker>
    <ColorPickerTrigger />
    <ColorPickerContent />
  </ColorPicker>
</template>
```

## API Reference

::api-reference{item="reka/color-picker"}
::

## Examples

### Square swatch trigger

A square button without the hex text.

::component-preview
---

name: color-picker/swatch
customize: true
align: center
replay: true
---

::

### Minimal panel

Only the color area and sliders, for tight spaces.

::component-preview
---

name: color-picker/minimal
customize: true
align: center
replay: true
---

::

### Alpha channel

Add a slider for opacity.

::component-preview
---

name: color-picker/with-alpha
customize: true
replay: true
---

::

### Pickers in a form

Wrap each picker in a `<label>` to give it a visible label. Set `ariaLabel` on the trigger to name it for screen readers. The picker has no `name` prop, so read the value from `v-model`.

::component-preview
---

name: color-picker/inline-fields
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the popover opens and closes at once.

::component-preview
---

name: color-picker/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

It follows the [WAI-ARIA slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/).

| Key                     | Description                                                  |
| :---------------------- | :----------------------------------------------------------- |
| `Enter` / `Space`       | On the trigger, opens or closes the panel.                   |
| `Escape`                | Closes the panel and returns focus to the trigger.           |
| `Tab` / `Shift` + `Tab` | Moves between the controls.                                  |
| `Arrow keys`            | Changes the area or a slider by one step.                    |
| `Shift` + `Arrow keys`  | Changes the area or a slider by ten steps.                   |
| `Page Up` / `Page Down` | Takes a larger step.                                         |
| `Home` / `End`          | In a slider or number box, sets the lowest or highest value. |
| `Enter`                 | In a number or hex box, applies the typed value.             |

## Notes

### ColorPicker

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes all [Reka UI root props](https://reka-ui.com/docs/components/popover#root), such as `open`, `defaultOpen`, and `modal`.

`v-model` accepts these strings:

- Hex: `#rgb`, `#rrggbb`, or `#rrggbbaa`.
- Functions with commas: `rgb()`, `rgba()`, `hsl()`, and `hsb()`.

Other strings, such as `red`, `var(--primary)`, or `ff0000`, are ignored. After you change the color, the picker writes hex back.

### ColorPickerTrigger

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button) and [Popover](https://www.shadcn-vue.com/docs/components/popover).

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

### ColorPickerContent

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes all [Reka UI content props and events](https://reka-ui.com/docs/components/popover#content), such as `side` and `collisionPadding`. The one exception is `sticky`.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-align]` | `"start" \| "center" \| "end"`           |

### ColorPickerSwatch

It also takes the [Reka UI Color Swatch](https://reka-ui.com/docs/components/color-swatch) props, such as `label`.

| Data Attribute          | Value                          |
| :---------------------- | :----------------------------- |
| `[data-color-contrast]` | `"light" \| "dark"`            |
| `[data-no-color]`       | Present when there is no color |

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

Use `ColorPicker` to let people choose a color. `v-model` is a hex string.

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

## API Reference

### ColorPicker

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes all [Reka UI root props](https://reka-ui.com/docs/components/popover#root), such as `open`, `defaultOpen`, and `modal`.

| Prop               | Type      | Default     | Description                                                               |
| :----------------- | :-------- | :---------- | :------------------------------------------------------------------------ |
| `modelValue`       | `string`  | —           | The hex color. `v-model`.                                                 |
| `defaultValue`     | `string`  | `"#000000"` | First color without `v-model`, or if `modelValue` is not valid at start.  |
| `withAlpha`        | `boolean` | `false`     | Adds the alpha slider. The hex has 8 digits when the color is not opaque. |
| `disabled`         | `boolean` | `false`     | Turns off the trigger and every control.                                  |
| `disableAnimation` | `boolean` | `false`     | Turns all animation off. Reduced motion is followed either way.           |
| `class`            | `string`  | —           | Classes on the wrapper.                                                   |

| Emit                | Payload   | Description                   |
| :------------------ | :-------- | :---------------------------- |
| `update:modelValue` | `string`  | The color changed.            |
| `update:open`       | `boolean` | The popover opened or closed. |

| Slot      | Props                         |
| :-------- | :---------------------------- |
| `default` | `hex: string`, `color: Color` |

### ColorPickerTrigger

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button) and [Popover](https://www.shadcn-vue.com/docs/components/popover).

| Prop        | Type                    | Default     | Description                                                                       |
| :---------- | :---------------------- | :---------- | :-------------------------------------------------------------------------------- |
| `variant`   | `"default" \| "swatch"` | `"default"` | `swatch` is a square button without the hex text.                                 |
| `ariaLabel` | `string`                | —           | Accessible name. The hex is added. `swatch` uses `"Pick color"` if you give none. |
| `class`     | `string`                | —           | Classes on the button.                                                            |

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

### ColorPickerContent

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes all [Reka UI content props and events](https://reka-ui.com/docs/components/popover#content), such as `side` and `collisionPadding`. The one exception is `sticky`.

| Prop          | Type                           | Default   | Description                   |
| :------------ | :----------------------------- | :-------- | :---------------------------- |
| `align`       | `"start" \| "center" \| "end"` | `"start"` | Alignment to the trigger.     |
| `sideOffset`  | `number`                       | `8`       | Distance from the trigger.    |
| `hidePreview` | `boolean`                      | `false`   | Hides the swatch and hex row. |
| `hideFields`  | `boolean`                      | `false`   | Hides the hex and HSL boxes.  |
| `class`       | `string`                       | —         | Classes on the panel.         |

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-align]` | `"start" \| "center" \| "end"`           |

### ColorPickerSwatch

| Prop    | Type              | Description      |
| :------ | :---------------- | :--------------- |
| `color` | `string \| Color` | Color to show.   |
| `class` | `string`          | Size and radius. |

It also takes the [Reka UI Color Swatch](https://reka-ui.com/docs/components/color-swatch) props, such as `label`.

| Data Attribute          | Value                          |
| :---------------------- | :----------------------------- |
| `[data-color-contrast]` | `"light" \| "dark"`            |
| `[data-no-color]`       | Present when there is no color |

#### Exported types

| Name                      | Shape                                                                           | Description                 |
| :------------------------ | :------------------------------------------------------------------------------ | :-------------------------- |
| `ColorPickerRootProps`    | `PopoverRootProps` and color props                                              | See **ColorPicker**.        |
| `ColorPickerTriggerProps` | `{ variant, ariaLabel, class }`                                                 | See **ColorPickerTrigger**. |
| `ColorPickerContentProps` | `PopoverContentProps` and panel props                                           | See **ColorPickerContent**. |
| `ColorPickerSwatchProps`  | `ColorSwatchProps` and `class`                                                  | See **ColorPickerSwatch**.  |
| `ColorPickerContext`      | `{ color, hex, withAlpha, disabled, disableAnimation, commitColor, commitHex }` | State shared by the parts.  |

### Package exports

```typescript
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerSwatch,
  ColorPickerTrigger,
} from "@/components/color-picker";

export type {
  ColorPickerContentProps,
  ColorPickerContext,
  ColorPickerRootProps,
  ColorPickerSwatchProps,
  ColorPickerTriggerProps,
} from "@/components/color-picker";
```

## Accepted colors

`v-model` accepts these strings:

- Hex: `#rgb`, `#rrggbb`, or `#rrggbbaa`.
- Functions with commas: `rgb()`, `rgba()`, `hsl()`, and `hsb()`.

Other strings, such as `red`, `var(--primary)`, or `ff0000`, are ignored. After you change the color, the picker writes hex back.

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

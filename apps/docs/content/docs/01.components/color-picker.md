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
    useForwardPropsEmits: https://reka-ui.com/docs/utilities/use-forward-props-emits
  shadcn-vue:
    Popover: https://www.shadcn-vue.com/docs/components/popover
    Button: https://www.shadcn-vue.com/docs/components/button
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveomit/
    useCloned: https://vueuse.org/core/usecloned/
item: reka/color-picker
---

::component-preview
---

name: color-picker/basic
customize: true
---

::

Use `ColorPicker` to let people choose a color. `v-model` is a hex string. Put `ColorPickerTrigger` and `ColorPickerContent` side by side inside it.

## Installation

::install-tabs{item="reka/color-picker"}
::

## Usage

```vue
<script setup lang="ts">
import { ColorPicker, ColorPickerContent, ColorPickerTrigger } from "@/components/color-picker";
import { ref } from "vue";

const color = ref("#41b883");
</script>

<template>
  <ColorPicker v-model="color">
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
---

::

### Minimal panel

Only the color area and sliders, for tight spaces.

::component-preview
---

name: color-picker/minimal
customize: true
align: center
---

::

### Alpha channel

Add a slider for opacity.

::component-preview
---

name: color-picker/with-alpha
customize: true
---

::

### Pickers in a form

Wrap each picker in a `<label>` to give it a visible label. Set `ariaLabel` on the trigger to name it for screen readers. The picker has no `name` prop, so read the value from `v-model`.

::component-preview
---

name: color-picker/inline-fields
customize: true
---

::

## API Reference

### ColorPicker

It takes all [Reka UI Popover root props](https://reka-ui.com/docs/components/popover#root), such as `open`, `defaultOpen`, and `modal`.

| Prop           | Type      | Default     | Description                                                               |
| :------------- | :-------- | :---------- | :------------------------------------------------------------------------ |
| `modelValue`   | `string`  | —           | The hex color. `v-model`.                                                 |
| `defaultValue` | `string`  | `"#000000"` | First color without `v-model`, or if `modelValue` is not valid at start.  |
| `withAlpha`    | `boolean` | `false`     | Adds the alpha slider. The hex has 8 digits when the color is not opaque. |
| `disabled`     | `boolean` | `false`     | Turns off the trigger and every control.                                  |
| `class`        | `string`  | —           | Classes on the wrapper.                                                   |

| Emit                | Payload   | Description                   |
| :------------------ | :-------- | :---------------------------- |
| `update:modelValue` | `string`  | The color changed.            |
| `update:open`       | `boolean` | The popover opened or closed. |

| Slot      | Props                         |
| :-------- | :---------------------------- |
| `default` | `hex: string`, `color: Color` |

### ColorPickerTrigger

| Prop        | Type                    | Default     | Description                                                                       |
| :---------- | :---------------------- | :---------- | :-------------------------------------------------------------------------------- |
| `variant`   | `"default" \| "swatch"` | `"default"` | `swatch` is a square button without the hex text.                                 |
| `ariaLabel` | `string`                | —           | Accessible name. The hex is added. `swatch` uses `"Pick color"` if you give none. |
| `class`     | `string`                | —           | Classes on the button.                                                            |

### ColorPickerContent

It takes all [Reka UI Popover content props and events](https://reka-ui.com/docs/components/popover#content), such as `side` and `collisionPadding`. The one exception is `sticky`.

| Prop          | Type                           | Default   | Description                  |
| :------------ | :----------------------------- | :-------- | :--------------------------- |
| `align`       | `"start" \| "center" \| "end"` | `"start"` | Alignment to the trigger.    |
| `sideOffset`  | `number`                       | `8`       | Distance from the trigger.   |
| `hidePreview` | `boolean`                      | `false`   | Hides the header swatch.     |
| `hideFields`  | `boolean`                      | `false`   | Hides the hex and HSL boxes. |
| `class`       | `string`                       | —         | Classes on the panel.        |

### ColorPickerSwatch

| Prop    | Type              | Description      |
| :------ | :---------------- | :--------------- |
| `color` | `string \| Color` | Color to show.   |
| `class` | `string`          | Size and radius. |

It also takes the [Reka UI Color Swatch](https://reka-ui.com/docs/components/color-swatch) props, such as `label`.

#### Exported types

| Name                      | Shape                                                         | Description                 |
| :------------------------ | :------------------------------------------------------------ | :-------------------------- |
| `ColorPickerRootProps`    | `PopoverRootProps` and color props                            | See **ColorPicker**.        |
| `ColorPickerTriggerProps` | `{ variant, ariaLabel, class }`                               | See **ColorPickerTrigger**. |
| `ColorPickerContentProps` | `PopoverContentProps` and panel props                         | See **ColorPickerContent**. |
| `ColorPickerSwatchProps`  | `ColorSwatchProps` and `class`                                | See **ColorPickerSwatch**.  |
| `ColorPickerContext`      | `{ color, hex, withAlpha, disabled, commitColor, commitHex }` | State shared by the parts.  |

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

The picker ignores other strings, such as `red`, `var(--primary)`, or `ff0000` without `#`. It writes hex back after you change the color.

## Accessibility

Every control works with the keyboard.

::item-docs{name="reka/color-picker"}
::

## RTL

Pass the direction to Reka with `ConfigProvider`, so the popover lines up with its trigger. Hex values stay left to right.

```vue
<ConfigProvider dir="rtl">
  <ColorPicker />
</ConfigProvider>
```

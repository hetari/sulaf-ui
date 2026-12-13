---
title: Color Picker
description: Pick a color as a hex string, in a popover, with Reka UI color parts.
new: true
beta: true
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
---

::component-preview
---

name: color-picker/basic
customize: true
---

::

Use `ColorPicker` to let people choose a color. `v-model` is a hex string. Put `ColorPickerTrigger` and `ColorPickerContent` side by side inside it.

## Installation

::::doc-tabs{default-value="cli"}
:::doc-tabs-list
::doc-tabs-trigger{value="cli"}
CLI
::

::doc-tabs-trigger{value="manual"}
Manual
::
:::

:::doc-tabs-content{value="cli"}
Add the component directly by registry URL:

::code-block-command{code="npx shadcn-vue@latest add <NUXT_PUBLIC_REGISTRY_URL>/color-picker.json"}
::

Or register the Sulaf namespace once in `components.json`, then install by name:

```json
{
  "registries": {
    "@sulaf": "<NUXT_PUBLIC_REGISTRY_URL>/{name}.json"
  }
}
```

::code-block-command{code="npx shadcn-vue@latest add @sulaf/color-picker"}
::

:::

:::doc-tabs-content{value="manual"}
::steps
::step
Install dependencies:
::

```bash
npm install @vueuse/core reka-ui
```

::step
Add the `button` and `popover` components:
::

```bash
npx shadcn-vue@latest add button popover
```

::manual-install{folder="color-picker"}
::

::step
Update import paths (`@/lib/utils`, `@/components/ui/popover`, and so on) to match your project.
::

::
:::
::::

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

#### Exported types

| Name                      | Shape                                                         | Description                 |
| :------------------------ | :------------------------------------------------------------ | :-------------------------- |
| `ColorPickerRootProps`    | `PopoverRootProps` and color props                            | See **ColorPicker**.        |
| `ColorPickerTriggerProps` | `{ variant, ariaLabel, class }`                               | See **ColorPickerTrigger**. |
| `ColorPickerContentProps` | `PopoverContentProps` and panel props                         | See **ColorPickerContent**. |
| `ColorPickerSwatchProps`  | `{ color, class }`                                            | See **ColorPickerSwatch**.  |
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

## Accepted colors

`v-model` accepts these strings:

- Hex: `#rgb`, `#rrggbb`, or `#rrggbbaa`.
- Functions with commas: `rgb()`, `rgba()`, `hsl()`, and `hsb()`.

The picker ignores other strings, such as `red`, `var(--primary)`, or `ff0000` without `#`. It writes hex back after you change the color.

## Accessibility

Every control works with the keyboard. In the area and the sliders, use the arrow keys, Page Up, Page Down, Home, and End. Press Escape to close the panel.

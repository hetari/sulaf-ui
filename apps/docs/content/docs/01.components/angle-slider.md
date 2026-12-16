---
title: Angle Slider
description: A circular slider to pick angles or ranges with mouse, touch or keyboard.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
    ConfigProvider: https://reka-ui.com/docs/utilities/config-provider
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveOmit/
    unrefElement: https://vueuse.org/core/unrefElement/
item: reka/angle-slider
---

::component-preview
---

name: angle-slider/basic
align: center
customize: true
---

::

`AngleSlider` is a dial for rotations, directions and other values on a circle. Press or drag on the track, or use the keyboard. With `dir="rtl"`, the dial runs the other way and the left and right arrow keys swap.

## Installation

::install-tabs{item="reka/angle-slider"}
::

## Layout

Import the parts and compose them together.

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

### AngleSlider

| Prop                    | Type                 | Default | Description                                                                 |
| :---------------------- | :------------------- | :------ | :-------------------------------------------------------------------------- |
| `modelValue`            | `number[]`           | —       | Controlled values, one for each thumb. Use with `v-model`.                  |
| `defaultValue`          | `number[]`           | `[0]`   | Initial values when uncontrolled.                                           |
| `min`                   | `number`             | `0`     | Lowest value.                                                               |
| `max`                   | `number`             | `100`   | Highest value.                                                              |
| `step`                  | `number`             | `1`     | Size of one step.                                                           |
| `minStepsBetweenThumbs` | `number`             | `0`     | Smallest gap between two thumbs, in steps.                                  |
| `size`                  | `number`             | `60`    | Radius of the track in pixels.                                              |
| `thickness`             | `number`             | `8`     | Width of the track in pixels.                                               |
| `startAngle`            | `number`             | `-90`   | Angle of `min` in degrees. `0` is the right side and angles grow clockwise. |
| `endAngle`              | `number`             | `270`   | Angle of `max` in degrees.                                                  |
| `disabled`              | `boolean`            | `false` | Turns off pointer and keyboard input.                                       |
| `inverted`              | `boolean`            | `false` | Runs the values the other way around the dial.                              |
| `dir`                   | `'ltr' \| 'rtl'`     | —       | Reading direction. Defaults to the `ConfigProvider` direction.              |
| `name`                  | `string`             | —       | Name of the form field. Several thumbs submit as `name[]`.                  |
| `form`                  | `string`             | —       | Id of the form that owns the field, when the slider is outside it.          |
| `as`                    | `AsTag \| Component` | `"div"` | Element or component to render.                                             |
| `asChild`               | `boolean`            | `false` | Merges the root into its child.                                             |

| Event               | Payload    | Description                             |
| :------------------ | :--------- | :-------------------------------------- |
| `update:modelValue` | `number[]` | The values changed.                     |
| `valueCommit`       | `number[]` | A drag ended, or a key changed a value. |

The default slot gives `modelValue`.

### AngleSliderTrack

The ring. Put `AngleSliderRange` inside it. `class` styles the rail.

### AngleSliderRange

The filled arc. With one thumb it starts at `min`. With more, it goes from the first value to the last.

### AngleSliderThumb

| Prop    | Type                 | Default  | Description                                                         |
| :------ | :------------------- | :------- | :------------------------------------------------------------------ |
| `index` | `number`             | `0`      | Position of the thumb's value. Set it when you have several thumbs. |
| `as`    | `AsTag \| Component` | `"span"` | Element or component to render.                                     |

Pass `aria-label` to name the value, such as `Rotation`.

### AngleSliderValue

| Prop   | Type                 | Default | Description                     |
| :----- | :------------------- | :------ | :------------------------------ |
| `unit` | `string`             | `"°"`   | Text after each value.          |
| `as`   | `AsTag \| Component` | `"div"` | Element or component to render. |

The default slot gives `modelValue`, so you can format the text.

### Keyboard

| Key                 | Action                                  |
| :------------------ | :-------------------------------------- |
| Arrow keys          | Changes the focused value by one step.  |
| Shift + Arrow keys  | Changes the focused value by ten steps. |
| Page Up / Page Down | Changes the focused value by ten steps. |
| Home                | Sets the first value to the minimum.    |
| End                 | Sets the last value to the maximum.     |
| Tab / Shift + Tab   | Moves between the thumbs.               |

#### Exported types

| Name                    | Shape | Description                  |
| :---------------------- | :---- | :--------------------------- |
| `AngleSliderProps`      | —     | Props of `AngleSlider`.      |
| `AngleSliderEmits`      | —     | Events of `AngleSlider`.     |
| `AngleSliderTrackProps` | —     | Props of `AngleSliderTrack`. |
| `AngleSliderRangeProps` | —     | Props of `AngleSliderRange`. |
| `AngleSliderThumbProps` | —     | Props of `AngleSliderThumb`. |
| `AngleSliderValueProps` | —     | Props of `AngleSliderValue`. |

### Package exports

```typescript
import {
  AngleSlider,
  AngleSliderRange,
  AngleSliderThumb,
  AngleSliderTrack,
  AngleSliderValue,
} from "@/components/angle-slider";

export type {
  AngleSliderEmits,
  AngleSliderProps,
  AngleSliderRangeProps,
  AngleSliderThumbProps,
  AngleSliderTrackProps,
  AngleSliderValueProps,
} from "@/components/angle-slider";
```

## Examples

### Controlled

Bind the values with `v-model` and set them from your own buttons.

::component-preview
---

name: angle-slider/controlled
align: center
customize: true
---

::

### Range

Two thumbs select a range of angles, with a smallest gap between them.

::component-preview
---

name: angle-slider/range
align: center
customize: true
---

::

### Partial arc

Set the start and end angles to leave a gap at the bottom.

::component-preview
---

name: angle-slider/arc
align: center
customize: true
---

::

### Themes

Color the parts with classes.

::component-preview
---

name: angle-slider/theme
align: center
customize: true
---

::

### Form

Give the slider a name to submit it with a form.

::component-preview
---

name: angle-slider/form
align: center
customize: true
---

::

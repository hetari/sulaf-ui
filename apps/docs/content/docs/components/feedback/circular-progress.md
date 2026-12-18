---
title: Circular Progress
description: A ring that shows how far a task is, or spins while the length is unknown.
new: true
component: true
links:
  Reka UI:
    Progress: https://reka-ui.com/docs/components/progress
    Primitive: https://reka-ui.com/docs/utilities/primitive
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveOmit/
    useIntervalFn: https://vueuse.org/shared/useIntervalFn/
item: reka/circular-progress
---

::component-preview
---

name: circular-progress/basic
align: center
customize: true
replay: true
---

::

`CircularProgress` shows how far a task is as a ring. Use it for uploads, loads and goals. Set the value to `null` when you do not know how long the task takes. For a ready ring in one tag, use `CircularProgressCombined`.

## Installation

::install-tabs{item="reka/circular-progress"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  CircularProgress,
  CircularProgressIndicator,
  CircularProgressRange,
  CircularProgressTrack,
  CircularProgressValueText,
} from "@/components/circular-progress";
</script>

<template>
  <CircularProgress>
    <CircularProgressIndicator>
      <CircularProgressTrack />
      <CircularProgressRange />
    </CircularProgressIndicator>
    <CircularProgressValueText />
  </CircularProgress>
</template>
```

## API Reference

### CircularProgress

| Prop               | Type                                                                       | Default | Description                                                                    |
| :----------------- | :------------------------------------------------------------------------- | :------ | :----------------------------------------------------------------------------- |
| `modelValue`       | `number \| null`                                                           | —       | Value from `0` to `max`. `null` is indeterminate.                              |
| `max`              | `number`                                                                   | `100`   | Value of a finished task.                                                      |
| `size`             | `number`                                                                   | `48`    | Width and height in pixels.                                                    |
| `thickness`        | `number`                                                                   | `4`     | Width of the ring in pixels.                                                   |
| `disableAnimation` | `boolean`                                                                  | `false` | Turns all animation off. Reduced motion is followed even when this is `false`. |
| `getValueLabel`    | `(value: number \| null \| undefined, max: number) => string \| undefined` | Percent | Makes the accessible name. `aria-label` replaces it.                           |
| `getValueText`     | `(value: number \| null \| undefined, max: number) => string \| undefined` | Percent | Makes `aria-valuetext`.                                                        |
| `as`               | `AsTag \| Component`                                                       | `"div"` | Element or component to render.                                                |
| `asChild`          | `boolean`                                                                  | `false` | Merges the root into its child.                                                |

| Event               | Payload          | Description                                |
| :------------------ | :--------------- | :----------------------------------------- |
| `update:modelValue` | `number \| null` | Reka replaced a value that is not valid.   |
| `update:max`        | `number`         | Reka replaced a maximum that is not valid. |

A value below `0` or above `max` is clamped to that range. A `max` that is not valid logs an error and becomes `100`. A value that is not a number logs an error and becomes indeterminate. The default slot gives `modelValue`. Pass `aria-label` to name the task, such as `Upload`.

### CircularProgressIndicator

The SVG that holds the ring. It spins while the value is indeterminate, and pulses if the user asks for reduced motion. When a value arrives, the ring finishes its turn first. With `disableAnimation`, it shows a still quarter arc.

### CircularProgressTrack

The full ring behind the range. It uses the text color at 20% opacity.

### CircularProgressRange

The arc for the value. It uses the text color. It starts at the top and turns the other way in right-to-left text.

### CircularProgressCombined

`CircularProgress`, `CircularProgressIndicator`, `CircularProgressTrack` and `CircularProgressRange` in one tag. It takes every prop of `CircularProgress`. Its default slot goes inside the ring, so put `CircularProgressValueText` there.

| Prop         | Type                      | Default | Description                               |
| :----------- | :------------------------ | :------ | :---------------------------------------- |
| `trackClass` | `HTMLAttributes["class"]` | —       | Classes for the ring behind the value.    |
| `rangeClass` | `HTMLAttributes["class"]` | —       | Classes for the arc that shows the value. |

### CircularProgressValueText

The text in the middle. It shows the percent, and nothing while indeterminate. The default slot gives `percentage`, from `0` to `100`.

| Prop | Type                 | Default  | Description                     |
| :--- | :------------------- | :------- | :------------------------------ |
| `as` | `AsTag \| Component` | `"span"` | Element or component to render. |

#### Exported types

| Name                             | Shape | Description                           |
| :------------------------------- | :---- | :------------------------------------ |
| `CircularProgressProps`          | —     | Props of `CircularProgress`.          |
| `CircularProgressEmits`          | —     | Events of `CircularProgress`.         |
| `CircularProgressCombinedProps`  | —     | Props of `CircularProgressCombined`.  |
| `CircularProgressIndicatorProps` | —     | Props of `CircularProgressIndicator`. |
| `CircularProgressTrackProps`     | —     | Props of `CircularProgressTrack`.     |
| `CircularProgressRangeProps`     | —     | Props of `CircularProgressRange`.     |
| `CircularProgressValueTextProps` | —     | Props of `CircularProgressValueText`. |

### Package exports

```typescript
import {
  CircularProgress,
  CircularProgressCombined,
  CircularProgressIndicator,
  CircularProgressRange,
  CircularProgressTrack,
  CircularProgressValueText,
} from "@/components/circular-progress";

export type {
  CircularProgressCombinedProps,
  CircularProgressEmits,
  CircularProgressIndicatorProps,
  CircularProgressProps,
  CircularProgressRangeProps,
  CircularProgressTrackProps,
  CircularProgressValueTextProps,
} from "@/components/circular-progress";
```

## Examples

### Combined

One tag draws the whole ring. Color it with `trackClass` and `rangeClass`.

::component-preview
---

name: circular-progress/combined
align: center
customize: true
replay: true
---

::

### Indeterminate

Pass `null` as the value to spin the ring.

::component-preview
---

name: circular-progress/indeterminate
align: center
customize: true
replay: true
---

::

### Controlled

Update the value while a task runs. Use `null` until you know its length.

::component-preview
---

name: circular-progress/controlled
align: center
customize: true
replay: true
---

::

### Colors

Set a text color on the root. The ring and the track follow it. Color the value text on its own.

::component-preview
---

name: circular-progress/theme
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the arc jumps to a new value, and the indeterminate ring does not spin or pulse.

::component-preview
---

name: circular-progress/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

`CircularProgress` has the `progressbar` role. It sets `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext`. A `null` value leaves out `aria-valuenow`, so it reads as indeterminate. Use `aria-label` to name the task. The ring itself is hidden from screen readers.

## Customization

The arc moves smoothly to a new value. To turn off this motion and the spin, set `disableAnimation`.

The ring uses the text color, so a class such as `text-chart-1` on the root colors it. The indeterminate spin is Tailwind `animate-spin`. Change it with the `--animate-spin` theme variable.

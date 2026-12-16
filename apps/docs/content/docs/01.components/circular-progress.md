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
---

::

`CircularProgress` shows the progress of a task as a ring. It is built on Reka UI `Progress`. Set the value to `null` when you do not know how long the task takes.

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

| Prop            | Type                                                                       | Default | Description                                          |
| :-------------- | :------------------------------------------------------------------------- | :------ | :--------------------------------------------------- |
| `modelValue`    | `number \| null`                                                           | —       | Value from `0` to `max`. `null` is indeterminate.    |
| `max`           | `number`                                                                   | `100`   | Value of a finished task.                            |
| `size`          | `number`                                                                   | `48`    | Width and height in pixels.                          |
| `thickness`     | `number`                                                                   | `4`     | Width of the ring in pixels.                         |
| `getValueLabel` | `(value: number \| null \| undefined, max: number) => string \| undefined` | Percent | Makes the accessible name. `aria-label` replaces it. |
| `getValueText`  | `(value: number \| null \| undefined, max: number) => string \| undefined` | —       | Makes `aria-valuetext`.                              |
| `as`            | `AsTag \| Component`                                                       | `"div"` | Element or component to render.                      |
| `asChild`       | `boolean`                                                                  | `false` | Merges the root into its child.                      |

| Event               | Payload          | Description                                |
| :------------------ | :--------------- | :----------------------------------------- |
| `update:modelValue` | `number \| null` | Reka replaced a value that is not valid.   |
| `update:max`        | `number`         | Reka replaced a maximum that is not valid. |

A value below `0` or above `max` logs an error and becomes indeterminate. The default slot gives `modelValue`.

Pass `aria-label` to name the task, such as `Upload`.

### CircularProgressIndicator

The SVG that holds the ring. It spins while the value is indeterminate. With reduced motion, it pulses.

### CircularProgressTrack

The full ring behind the range. Use `class` to set its color.

### CircularProgressRange

The arc for the value. It starts at the top and runs the other way in right-to-left text.

### CircularProgressValueText

The text in the middle. It shows the percent, and nothing while indeterminate. The default slot gives `modelValue`, `max` and `percentage`.

| Prop | Type                 | Default  | Description                     |
| :--- | :------------------- | :------- | :------------------------------ |
| `as` | `AsTag \| Component` | `"span"` | Element or component to render. |

#### Exported types

| Name                             | Shape | Description                           |
| :------------------------------- | :---- | :------------------------------------ |
| `CircularProgressProps`          | —     | Props of `CircularProgress`.          |
| `CircularProgressEmits`          | —     | Events of `CircularProgress`.         |
| `CircularProgressIndicatorProps` | —     | Props of `CircularProgressIndicator`. |
| `CircularProgressTrackProps`     | —     | Props of `CircularProgressTrack`.     |
| `CircularProgressRangeProps`     | —     | Props of `CircularProgressRange`.     |
| `CircularProgressValueTextProps` | —     | Props of `CircularProgressValueText`. |

### Package exports

```typescript
import {
  CircularProgress,
  CircularProgressIndicator,
  CircularProgressRange,
  CircularProgressTrack,
  CircularProgressValueText,
} from "@/components/circular-progress";

export type {
  CircularProgressEmits,
  CircularProgressIndicatorProps,
  CircularProgressProps,
  CircularProgressRangeProps,
  CircularProgressTrackProps,
  CircularProgressValueTextProps,
} from "@/components/circular-progress";
```

## Examples

### Indeterminate

Pass `null` as the value to spin the ring.

::component-preview
---

name: circular-progress/indeterminate
align: center
customize: true
---

::

### Controlled

Update the value while a task runs.

::component-preview
---

name: circular-progress/controlled
align: center
customize: true
---

::

### Themes

Color the parts with classes.

::component-preview
---

name: circular-progress/theme
align: center
customize: true
---

::

---
title: Timer
description: A countdown or a stopwatch, from days to milliseconds, with start, pause and reset buttons you place yourself.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/timer
---

::component-preview
---

name: timer/basic
align: center
customize: true
---

::

A timer counts down to zero or to a date, or counts up like a stopwatch. Use it for a sale that ends, a wait for a new sign-in code, or a lap time. To show how much of a task is done, use a [Progress](https://www.shadcn-vue.com/docs/components/progress) bar.

## Installation

::install-tabs{item="reka/timer"}
::

## Layout

`Timer` alone shows the time. To add buttons, import the parts and compose them together.

```vue
<script setup lang="ts">
import { Timer, TimerButton, TimerDisplay, TimerUnit } from "@/components/timer";
</script>

<template>
  <Timer :units="['minutes', 'seconds']">
    <TimerDisplay>
      <TimerUnit unit="minutes" />
      <TimerUnit unit="seconds" />
    </TimerDisplay>
    <TimerButton action="start" />
    <TimerButton action="pause" />
    <TimerButton action="reset" />
  </Timer>
</template>
```

## Examples

### Stopwatch

Leave out `duration` and `until` to count up. The default slot gives you `elapsed`, so you can save lap times.

::component-preview
---

name: timer/stopwatch
align: center
customize: true
---

::

### Sale

Set `until` to count down to a date. The timer runs by itself, so it needs no buttons. Use `TimerUnit` to make your own layout.

::component-preview
---

name: timer/sale
align: center
---

::

### Resend a code

Set `auto-start` to run at once. The start button works again when the time is over.

::component-preview
---

name: timer/resend
align: center
customize: true
---

::

## API Reference

::api-reference{item="reka/timer"}
::

## Accessibility

The display has the `timer` role, so a screen reader does not announce each tick. To announce the end, show a message in a live region on `complete`.

A button that cannot act stays focusable, and a screen reader reads it as disabled.

### Keyboard Interactions

The buttons follow the [WAI-ARIA Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/).

| Key              | Description                    |
| :--------------- | :----------------------------- |
| `Tab`            | Moves focus between buttons.   |
| `Enter`, `Space` | Starts, pauses or resets time. |

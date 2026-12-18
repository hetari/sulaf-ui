---
title: Swap
description: Swap between two states with a click or on hover, with four animations.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/swap
---

::component-preview
---

name: swap/basic
align: center
customize: true
replay: true
---

::

`Swap` shows one of two parts and animates to the other. Use it for icon toggles, such as sun and moon, or copy and check.

## Installation

::install-tabs{item="reka/swap"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { Swap, SwapOff, SwapOn } from "@/components/swap";
</script>

<template>
  <Swap>
    <SwapOn />
    <SwapOff />
  </Swap>
</template>
```

## API Reference

::api-reference{item="reka/swap"}
::

## Notes

### Swap

It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`.

The root is a `button` with `aria-pressed`. Give it an `aria-label` when it holds only an icon. Hover works for a mouse only. A tap, `Enter` and `Space` swap it in both modes.

| Data Attribute     | Value                                     |
| :----------------- | :---------------------------------------- |
| `[data-state]`     | `"on" \| "off"`                           |
| `[data-animation]` | `"fade" \| "rotate" \| "flip" \| "scale"` |
| `[data-disabled]`  | Present when `disabled`.                  |

### SwapOn and SwapOff

`SwapOn` shows when the state is on. `SwapOff` shows when it is off. Each part takes `as`, `asChild`, and `class`.

The hidden part is `absolute`, invisible, and inert. Add `flex` and `gap-*` on a part to put an icon next to a label. If the user asks for reduced motion, the parts only fade. Set `disableAnimation` on `Swap` to change them with no animation.

| Data Attribute | Value           |
| :------------- | :-------------- |
| `[data-state]` | `"on" \| "off"` |

#### Functions

| Function         | Returns           | Description                   |
| :--------------- | :---------------- | :---------------------------- |
| `useSwapContext` | `SwapRootContext` | Call it in a child of `Swap`. |

## Examples

### Animations

Set `animation` to `fade`, `rotate`, `flip`, or `scale`.

::component-preview
---

name: swap/animations
align: center
replay: true
---

::

### Hover

Set `activation-mode="hover"` to swap while the pointer is over the element. The parts fill the size of the root, so they can hold large content.

::component-preview
---

name: swap/flip-card
align: center
customize: true
replay: true
---

::

### Controlled

Use `v-model:swapped` to read and set the state from outside.

::component-preview
---

name: swap/controlled
align: center
replay: true
---

::

### Icon and label

Put an icon next to a label in each part. The root changes width with the part that shows. Give it a fixed width if the layout must not move.

::component-preview
---

name: swap/bookmark
align: center
replay: true
---

::

### Copy button

Drive the swap from outside. It follows `copied` and goes back by itself after two seconds.

::component-preview
---

name: swap/copy-button
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the two parts change at once, with no fade, turn, flip, or scale.

::component-preview
---

name: swap/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/).

| Key              | Description              |
| :--------------- | :----------------------- |
| `Enter`, `Space` | Swaps the state.         |
| `Tab`            | Moves focus to the swap. |

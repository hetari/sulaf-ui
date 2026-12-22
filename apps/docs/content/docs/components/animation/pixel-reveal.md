---
title: Pixel Reveal
description: One picture changes into another behind a cover of small squares.
new: true
component: true
item: reka/pixel-reveal
---

`PixelReveal` changes one picture into another behind small squares that cover it in random order and then clear. Use it for a team photo, a product shot, or a before and after. For a toggle between two icons, use [Swap](/docs/components/actions/swap).

::component-preview
---

name: pixel-reveal/basic
align: center
customize: true
replay: true
---

::

## Installation

::install-tabs{item="reka/pixel-reveal"}
::

## Layout

Import the component and wrap your content.

```vue
<script setup lang="ts">
import { PixelReveal } from "@/components/pixel-reveal";
</script>

<template>
  <PixelReveal aria-label="Show the other photo">
    <img src="/first.jpg" alt="" />
    <template #reveal>
      <img src="/second.jpg" alt="" />
    </template>
  </PixelReveal>
</template>
```

## API Reference

::api-reference{item="reka/pixel-reveal"}
::

## Examples

### Controlled

Use `v-model:swapped` to change the picture from outside. This demo also changes on click and uses more squares.

::component-preview
---

name: pixel-reveal/controlled
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the picture changes at once.

::component-preview
---

name: pixel-reveal/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/).

| Key              | Description                                    |
| :--------------- | :--------------------------------------------- |
| `Enter`, `Space` | Changes the picture, in both activation modes. |
| `Tab`            | Moves focus to the picture.                    |

## Notes

### PixelReveal

The root is a button with `aria-pressed`, so give it an `aria-label`. A screen reader does not read the `alt` text inside it. Do not put links or other buttons in the slots.

Give the component a size, and use `size-full object-cover` on each picture. In `hover` mode, hover works for a mouse only, and a tap also changes the picture. If the user asks for reduced motion, there are no squares and the pictures cross-fade.

| Data Attribute    | Value                                                     |
| :---------------- | :-------------------------------------------------------- |
| `[data-state]`    | `"on" \| "off"`                                           |
| `[data-disabled]` | Present when `disabled`.                                  |
| `[data-covered]`  | Present on the squares layer while it covers the picture. |

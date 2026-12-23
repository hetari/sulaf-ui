---
title: Image Effect Pixel
description: A picture that steps from large pixel blocks to sharp when it scrolls into view.
new: true
component: true
item: image-effect-pixel
---

`ImageEffectPixel` shows a picture as large blocks, then sharpens it in steps once the reader scrolls to it. Use it for a large photo, such as a landscape or a cover. To change one picture into another, use [Pixel Reveal](/docs/components/image-effects/pixel-reveal).

::component-preview
---

name: image-effect-pixel/basic
align: center
customize: true
replay: true
---

::

## Installation

::install-tabs{item="image-effect-pixel"}
::

## Layout

```vue
<script setup lang="ts">
import { ImageEffectPixel } from "@/components/image-effect-pixel";
</script>

<template>
  <ImageEffectPixel src="/photo.jpg" alt="Mountains at sunrise" class="aspect-16/10" />
</template>
```

## API Reference

::api-reference{item="image-effect-pixel"}
::

## Examples

### No animation

With `disableAnimation`, the picture is sharp from the start.

::component-preview
---

name: image-effect-pixel/no-animation
align: center
customize: true
replay: true
---

::

## Notes

Give the frame a ratio with `class`, so the page does not move when the picture loads. The picture fills the frame as `object-cover`.

Attributes such as `loading` or `srcset` go to the `img`. The picture can come from another site, and needs no CORS header.

If the user asks for reduced motion, the picture is sharp at once.

| Data Attribute | Value                    |
| :------------- | :----------------------- |
| `[data-state]` | `"pixelated" \| "sharp"` |

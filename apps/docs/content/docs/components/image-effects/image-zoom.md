---
title: Image Zoom
description: Select a photo, screenshot or diagram to see it enlarged over the page.
new: true
component: true
links:
  Reka UI:
    Focus Scope: https://reka-ui.com/docs/utilities/focus-scope
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/image-zoom
---

::component-preview
---

name: image-zoom/basic
align: center
customize: true
replay: true
---

::

`ImageZoom` moves a photo, screenshot or SVG diagram from its place to the middle of the screen. Use it when a photo or chart is too detailed at the size it has in the page. It only shows the image: to choose the part of a photo to keep, use an [Image Cropper](/docs/components/media/cropper).

## Installation

::install-tabs{item="reka/image-zoom"}
::

## Layout

Import the component and wrap your image.

```vue
<script setup lang="ts">
import { ImageZoom } from "@/components/image-zoom";
</script>

<template>
  <ImageZoom>
    <img src="/photo.jpg" alt="A mountain lake" />
  </ImageZoom>
</template>
```

## API Reference

::api-reference{item="reka/image-zoom"}
::

## Examples

### Diagram

Wrap an inline SVG with a `viewBox`. It stays sharp at any size.

::component-preview
---

name: image-zoom/diagram
align: center
replay: true
---

::

### Cropped thumbnail

A square thumbnail opens up to the whole photo as it moves. Load a file that is large enough for the full screen.

::component-preview
---

name: image-zoom/cropped
align: center
replay: true
---

::

### Controlled

Bind `v-model:open` to open the view from your own button. To control it another way, pass `open` and listen for `update:open`. Without a listener, a click still opens and closes the view.

::component-preview
---

name: image-zoom/controlled
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the view opens and closes at once.

::component-preview
---

name: image-zoom/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) pattern.

| Key               | Description                     |
| :---------------- | :------------------------------ |
| Enter / Space     | Enlarges the focused image.     |
| Escape            | Closes the enlarged view.       |
| Tab / Shift + Tab | Stays inside the enlarged view. |

## Notes

### ImageZoom

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button), for the close button.

A click anywhere in the enlarged view closes it. The page does not scroll while it is open.

The thumbnail is a button, so do not put links or buttons inside it. Give the image an `alt`, or the SVG an `aria-label`: it names the button.

The element itself moves into the view, so it is not loaded or copied a second time. Its size follows the first element of the slot.

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

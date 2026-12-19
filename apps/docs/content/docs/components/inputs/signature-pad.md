---
title: Signature Pad
description: A box to sign in with a mouse, a pen or a finger, kept as SVG paths and exported as a PNG, JPEG or SVG image.
new: true
component: true
links:
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/signature-pad
---

::component-preview
---

name: signature-pad/basic
align: center
customize: true
---

::

A signature pad is a box that people sign with a mouse, a pen or a finger. Each stroke is kept as an SVG path, and the pad gives you the drawing as a PNG, JPEG or SVG image when a stroke ends. Use it when a form needs a drawn mark, such as a proof of delivery, a consent form or a lease signed on a tablet.

When a typed name is enough to agree to terms, an [Input](https://www.shadcn-vue.com/docs/components/input) with a [Checkbox](https://www.shadcn-vue.com/docs/components/checkbox) is faster to fill in.

## Installation

::install-tabs{item="reka/signature-pad"}
::

## Layout

`SignaturePad` draws the area and the Clear button by itself. Import the parts to change them.

```vue
<script setup lang="ts">
import {
  SignaturePad,
  SignaturePadCanvas,
  SignaturePadClear,
  SignaturePadUndo,
} from "@/components/signature-pad";
</script>

<template>
  <SignaturePad>
    <SignaturePadCanvas />
    <SignaturePadUndo />
    <SignaturePadClear />
  </SignaturePad>
</template>
```

## Examples

### Image

`drawEnd` gives you a data URL after each stroke. Set `format` to `png`, `jpeg` or `svg`. Images use black ink, unless you set `penColor`.

::component-preview
---

name: signature-pad/export
align: center
customize: true
---

::

### Controlled

Bind the strokes with `v-model`, and add `SignaturePadUndo` to remove the last one. You can save the paths and show them again later. They use the pixels of the box that they were drawn in.

::component-preview
---

name: signature-pad/controlled
align: center
customize: true
---

::

### Form

Set `name` to send the image with a form. With `required`, the browser stops the form while the pad is empty.

::component-preview
---

name: signature-pad/form
align: center
customize: true
---

::

## API Reference

::api-reference{item="reka/signature-pad"}
::

## Accessibility

Drawing needs a pointer. Offer another way to agree, such as a typed name, for people who use only a keyboard. The Undo and Clear buttons work with `Enter` and `Space`.

---
title: QR Code
description: A QR code with dot, square, rounded or diamond modules, a center logo and download.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/qr-code
---

::component-preview
---

name: qr-code/basic
align: center
customize: true
replay: true
---

::

`QrCode` turns text or a URL into a QR code drawn as SVG. Use it for links, payments and pairing a phone. It renders on the server too. The modules bloom from the center when the code appears, and again when `shape` changes.

## Installation

::install-tabs{item="reka/qr-code"}
::callout{type="tip" title="Global CSS"}
The CLI **adds the rules from `qr-code.css` to your global stylesheet**. You do not need to import a CSS file.
::
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { QrCode, QrCodeDownload, QrCodeOverlay, QrCodeSvg } from "@/components/qr-code";
</script>

<template>
  <QrCode value="https://example.com">
    <QrCodeSvg>
      <QrCodeOverlay />
    </QrCodeSvg>
    <QrCodeDownload />
  </QrCode>
</template>
```

## API Reference

::api-reference{item="reka/qr-code"}
::

## Notes

### QrCode

The default slot gives `error`.

| Data Attribute | Value                                          |
| :------------- | :--------------------------------------------- |
| `[data-shape]` | `"dots" \| "square" \| "rounded" \| "diamond"` |

### QrCodeSvg

Draws the code. Screen readers read it as "QR code:" and the value. Its default slot goes on top of the code. It takes `class`.

### QrCodeOverlay

A box in the center for a logo. Set `logoSize` on `QrCode` to clear space for it. An `img` or `svg` directly inside fills the box.

### QrCodeDownload

A [Button](https://www.shadcn-vue.com/docs/components/button) that saves the code as a file. It is disabled when there is no code. The default slot replaces the icon and text.

The file keeps the colors on screen. It includes a logo only if the logo is an `<img>`. An image from another site must allow CORS. An inline `<svg>` logo is left out.

## Examples

### Shapes

Pick a shape to see the modules change.

::component-preview
---

name: qr-code/shapes
align: center
customize: true
replay: true
---

::

### Colors

Keep the code darker than its background. In dark mode, the default code is light on dark, and some scanners cannot read it. Set `color` and `backgroundColor` to keep it dark on light.

::component-preview
---

name: qr-code/colors
align: center
customize: true
replay: true
---

::

### Download

Type a value, then save it as PNG or SVG. The logo goes in the file.

::component-preview
---

name: qr-code/download
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the code shows at once.

::component-preview
---

name: qr-code/no-animation
align: center
customize: true
replay: true
---

::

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

### QrCode

| Prop               | Type                                           | Default            | Description                                                            |
| :----------------- | :--------------------------------------------- | :----------------- | :--------------------------------------------------------------------- |
| `value`            | `string`                                       | —                  | Text or URL to encode. Nothing is drawn when it is empty.              |
| `shape`            | `"dots" \| "square" \| "rounded" \| "diamond"` | `"dots"`           | Shape of the modules. The corner squares are sharp only with `square`. |
| `size`             | `number`                                       | `200`              | Width and height in pixels.                                            |
| `level`            | `"L" \| "M" \| "Q" \| "H"`                     | `"M"`              | Error correction. The default is `"H"` when `logoSize` is above `0`.   |
| `margin`           | `number`                                       | `2`                | Empty border around the code, in modules.                              |
| `logoSize`         | `number`                                       | `0`                | Part of the code width kept clear for a logo, up to `0.3`.             |
| `color`            | `string \| Color`                              | Text color         | Color of the modules.                                                  |
| `eyeColor`         | `string \| Color`                              | `color`            | Color of the three corner squares.                                     |
| `backgroundColor`  | `string \| Color`                              | `background` token | Color behind the code.                                                 |
| `disableAnimation` | `boolean`                                      | `false`            | Turns all animation off. Reduced motion is followed even when `false`. |
| `as`               | `AsTag \| Component`                           | `"div"`            | Element or component to render.                                        |
| `asChild`          | `boolean`                                      | `false`            | Merges the root into its child.                                        |

| Event   | Payload | Description                                              |
| :------ | :------ | :------------------------------------------------------- |
| `error` | `Error` | The value cannot be encoded, for example it is too long. |

The default slot gives `error`.

| Data Attribute | Value                                          |
| :------------- | :--------------------------------------------- |
| `[data-shape]` | `"dots" \| "square" \| "rounded" \| "diamond"` |

### QrCodeSvg

Draws the code. Screen readers read it as "QR code:" and the value. Its default slot goes on top of the code. It takes `class`.

### QrCodeOverlay

A box in the center for a logo. Set `logoSize` on `QrCode` to clear space for it. An `img` or `svg` directly inside fills the box.

| Prop      | Type                 | Default | Description                     |
| :-------- | :------------------- | :------ | :------------------------------ |
| `as`      | `AsTag \| Component` | `"div"` | Element or component to render. |
| `asChild` | `boolean`            | `false` | Merges the box into its child.  |

### QrCodeDownload

A [Button](https://www.shadcn-vue.com/docs/components/button) that saves the code as a file. It is disabled when there is no code. The default slot replaces the icon and text.

The file keeps the colors on screen. It includes a logo only if the logo is an `<img>`. An image from another site must allow CORS. An inline `<svg>` logo is left out.

| Prop         | Type                        | Default     | Description                              |
| :----------- | :-------------------------- | :---------- | :--------------------------------------- |
| `format`     | `"png" \| "svg"`            | `"png"`     | File type to save.                       |
| `filename`   | `string`                    | `"qr-code"` | File name without the extension.         |
| `resolution` | `number`                    | `1024`      | Width and height of the file, in pixels. |
| `variant`    | `ButtonVariants["variant"]` | `"outline"` | Button style.                            |
| `size`       | `ButtonVariants["size"]`    | —           | Button size.                             |
| `as`         | `AsTag \| Component`        | `"button"`  | Element or component to render.          |
| `asChild`    | `boolean`                   | `false`     | Merges the button into its child.        |

#### Exported types

| Name                  | Shape                                          | Description                |
| :-------------------- | :--------------------------------------------- | :------------------------- |
| `QrCodeProps`         | —                                              | Props of `QrCode`.         |
| `QrCodeEmits`         | —                                              | Events of `QrCode`.        |
| `QrCodeSvgProps`      | —                                              | Props of `QrCodeSvg`.      |
| `QrCodeOverlayProps`  | —                                              | Props of `QrCodeOverlay`.  |
| `QrCodeDownloadProps` | —                                              | Props of `QrCodeDownload`. |
| `QrCodeShape`         | `"dots" \| "square" \| "rounded" \| "diamond"` | Shape of the modules.      |
| `QrCodeLevel`         | `"L" \| "M" \| "Q" \| "H"`                     | Error correction level.    |
| `QrCodeFormat`        | `"png" \| "svg"`                               | File type of a download.   |

### Package exports

```typescript
import { QrCode, QrCodeDownload, QrCodeOverlay, QrCodeSvg } from "@/components/qr-code";

export type {
  QrCodeDownloadProps,
  QrCodeEmits,
  QrCodeFormat,
  QrCodeLevel,
  QrCodeOverlayProps,
  QrCodeProps,
  QrCodeShape,
  QrCodeSvgProps,
} from "@/components/qr-code";
```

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

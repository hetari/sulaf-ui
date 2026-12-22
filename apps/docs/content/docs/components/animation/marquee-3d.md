---
title: 3D Marquee
description: A tilted grid of images whose columns scroll without end.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/marquee-3d
---

::component-preview
---

name: marquee-3d/basic
customize: true
replay: true
---

::

`Marquee3D` lays a grid of images back at an angle and keeps its columns scrolling, every other one the other way. Use it as a backdrop behind a hero heading or at the top of a template gallery, with the text in the default slot. For a row of logos or quotes that people should read, use a [Marquee](/docs/components/animation/marquee) instead.

## Installation

::install-tabs{item="reka/marquee-3d"}
::callout{type="tip" title="Global CSS"}
3D Marquee installs [Marquee](/docs/components/animation/marquee) too, and the CLI **adds the rules from `marquee.css` to your global stylesheet**.
::
::

## Layout

Import the component, pass your image URLs, and wrap your content.

```vue
<script setup lang="ts">
import { Marquee3D } from "@/components/marquee-3d";
</script>

<template>
  <Marquee3D :images="images"> Heading </Marquee3D>
</template>
```

## API Reference

::api-reference{item="reka/marquee-3d"}
::

## Examples

### No animation

With [`disableAnimation`](#marquee3d), the columns stay still.

::component-preview
---

name: marquee-3d/no-animation
customize: true
replay: true
---

::

## Notes

### Marquee3D

The root is a [Reka UI Primitive](https://reka-ui.com/docs/utilities/primitive), so `as` can change the element. It is at least `min-h-96` tall. Set a height with `class`.

The images are decoration: they are hidden from screen readers. Do not use them to show something a reader needs. Use the normal text color on top of them, not `text-muted-foreground`. Raise [`dim`](#marquee3d) for small text.

The columns move without end, and there is no pause button. [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) asks for a way to stop motion that lasts more than five seconds, so add a button to your page and bind [`paused`](#marquee3d), or set `disableAnimation`.

Each image is shown at a 4:3 ratio and cropped to fit.

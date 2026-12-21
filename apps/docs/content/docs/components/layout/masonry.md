---
title: Masonry
description: A responsive masonry layout that renders only the items near the window.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/masonry
---

::component-preview
---

name: masonry/basic
customize: true
replay: true
---

::

`Masonry` puts items of different heights in columns. Each item goes under the shortest column, so there are no big gaps. Use it for galleries, cards and feeds. Only the items near the window are in the page, so long lists stay fast.

## Installation

::install-tabs{item="reka/masonry"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { Masonry, MasonryItem } from "@/components/masonry";
</script>

<template>
  <Masonry>
    <MasonryItem />
  </Masonry>
</template>
```

## API Reference

::api-reference{item="reka/masonry"}
::

## Examples

### Linear

Set `linear` to keep the items close to reading order. Without it, the shortest column always wins.

::component-preview
---

name: masonry/linear
customize: true
replay: true
---

::

### Server fallback

Use `defaultWidth` and the `fallback` slot to render something on the server. This avoids a layout jump.

::component-preview
---

name: masonry/ssr
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, new items show at once, and items jump to their new places when the layout changes.

::component-preview
---

name: masonry/no-animation
align: center
customize: true
replay: true
---

::

## Notes

### Masonry

`Masonry` follows the scroll of the window, so use it in a page that scrolls, not in a box that scrolls. Items are measured in the browser, so they are not in the server HTML. Use `fallback` to avoid a jump.

### MasonryItem

`Masonry` sets the position and the width of an item, so set the height with content or with a class. The layout follows when the height changes, and the items slide to their new places. Use a transition class that names its property, such as `transition-shadow`. With `transition-all`, the item moves twice.

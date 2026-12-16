---
title: Masonry
description: A responsive masonry layout that renders only the items near the window.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
    createContext: https://reka-ui.com/docs/utilities/create-context
  shadcn-vue:
    Skeleton: https://www.shadcn-vue.com/docs/components/skeleton
  VueUse:
    unrefElement: https://vueuse.org/core/unrefElement/
    useElementSize: https://vueuse.org/core/useElementSize/
    useWindowSize: https://vueuse.org/core/useWindowSize/
    useWindowScroll: https://vueuse.org/core/useWindowScroll/
    refDebounced: https://vueuse.org/shared/refDebounced/
    refThrottled: https://vueuse.org/shared/refThrottled/
    refAutoReset: https://vueuse.org/shared/refAutoReset/
    useRafFn: https://vueuse.org/core/useRafFn/
    useMounted: https://vueuse.org/core/useMounted/
item: reka/masonry
---

::component-preview
---

name: masonry/basic
customize: true
---

::

`Masonry` puts items of different heights in columns. Each item goes under the shortest column, so there are no big gaps. The number of columns follows the width of the container. Only the items near the window are in the page, so long lists stay fast.

## Installation

::install-tabs{item="reka/masonry"}
::

## Layout

Put a `MasonryItem` for each item inside `Masonry`. The items must be direct children, or come from a `v-for` there.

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

::item-docs{name="reka/masonry"}
::

### Masonry

| Prop             | Type                                        | Default | Description                                                   |
| :--------------- | :------------------------------------------ | :------ | :------------------------------------------------------------ |
| `columnWidth`    | `number`                                    | `200`   | Wanted width of a column in pixels. The column count follows. |
| `columnCount`    | `number`                                    | —       | Fixed number of columns. Overrides `columnWidth`.             |
| `maxColumnCount` | `number`                                    | —       | Most columns to show.                                         |
| `gap`            | `number \| { column: number; row: number }` | `0`     | Space between items in pixels.                                |
| `linear`         | `boolean`                                   | `false` | Keeps the items close to reading order, from left to right.   |
| `itemHeight`     | `number`                                    | `300`   | Height to guess for items that are not measured yet.          |
| `defaultWidth`   | `number`                                    | —       | Width to use on the server.                                   |
| `defaultHeight`  | `number`                                    | —       | Window height to use on the server.                           |
| `overscan`       | `number`                                    | `2`     | Screens of items to render above and below the window.        |
| `scrollFps`      | `number`                                    | `12`    | Most scroll updates per second.                               |
| `as`             | `string \| Component`                       | `"div"` | Element to render.                                            |
| `asChild`        | `boolean`                                   | `false` | Renders the child instead of an element.                      |
| `class`          | `string`                                    | —       | Classes on the root.                                          |

| Slot       | Description                                                        |
| :--------- | :----------------------------------------------------------------- |
| `default`  | The `MasonryItem` parts.                                           |
| `fallback` | What the server renders. The items replace it when the page loads. |

`Masonry` follows the scroll of the window, so use it in a page that scrolls, not in a box that scrolls. Items are measured in the browser, so they are not in the server HTML. Use `fallback` to avoid a jump.

### MasonryItem

It takes `as`, `asChild` and `class`. `Masonry` sets the position and the width of an item, so set the height with content or with a class. The layout follows when the height changes.

#### Exported types

| Name               | Shape                                       | Description          |
| :----------------- | :------------------------------------------ | :------------------- |
| `MasonryProps`     | `PrimitiveProps` and the props above        | See **Masonry**.     |
| `MasonryItemProps` | `PrimitiveProps` and `class`                | See **MasonryItem**. |
| `MasonryGap`       | `number \| { column: number; row: number }` | Space between items. |

## Examples

### Linear

Set `linear` to keep the items close to reading order. Without it, the shortest column always wins.

::component-preview
---

name: masonry/linear
customize: true
---

::

### Server fallback

Use `defaultWidth`, `defaultHeight` and the `fallback` slot to render something on the server. This avoids a layout jump.

::component-preview
---

name: masonry/ssr
customize: true
---

::

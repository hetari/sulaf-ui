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

`Masonry` puts items of different heights in columns. Each item goes under the shortest column, so there are no big gaps. Only the items near the window are in the page, so long lists stay fast.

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

### Masonry

`Masonry` follows the scroll of the window, so use it in a page that scrolls, not in a box that scrolls. Items are measured in the browser, so they are not in the server HTML. Use `fallback` to avoid a jump.

| Prop               | Type                                        | Default | Description                                                   |
| :----------------- | :------------------------------------------ | :------ | :------------------------------------------------------------ |
| `columnWidth`      | `number`                                    | `200`   | Wanted width of a column in pixels. The column count follows. |
| `columnCount`      | `number`                                    | —       | Fixed number of columns. Overrides `columnWidth`.             |
| `maxColumnCount`   | `number`                                    | —       | Most columns to show.                                         |
| `gap`              | `number \| { column: number; row: number }` | `0`     | Space between items in pixels.                                |
| `linear`           | `boolean`                                   | `false` | Keeps the items close to reading order, from left to right.   |
| `itemHeight`       | `number`                                    | `300`   | Height to guess for items that are not measured yet.          |
| `defaultWidth`     | `number`                                    | —       | Width to use on the server.                                   |
| `overscan`         | `number`                                    | `2`     | Screens of items to render above and below the window.        |
| `disableAnimation` | `boolean`                                   | `false` | Turns all animation off. Reduced motion is always followed.   |
| `as`               | `string \| Component`                       | `"div"` | Element to render.                                            |
| `class`            | `string`                                    | —       | Classes on the root.                                          |

| Slot       | Description                                                        |
| :--------- | :----------------------------------------------------------------- |
| `default`  | The `MasonryItem` parts. They must be direct children.             |
| `fallback` | What the server renders. The items replace it when the page loads. |

### MasonryItem

`Masonry` sets the position and the width of an item, so set the height with content or with a class. The layout follows when the height changes, and the items slide to their new places. Use a transition class that names its property, such as `transition-shadow`. With `transition-all`, the item moves twice.

| Prop      | Type                  | Default | Description                   |
| :-------- | :-------------------- | :------ | :---------------------------- |
| `as`      | `string \| Component` | `"div"` | Element to render.            |
| `asChild` | `boolean`             | `false` | Render the child as the item. |
| `class`   | `string`              | —       | Classes on the item.          |

#### Exported types

| Name               | Shape                                       | Description             |
| :----------------- | :------------------------------------------ | :---------------------- |
| `MasonryProps`     | —                                           | Props of `Masonry`.     |
| `MasonryItemProps` | —                                           | Props of `MasonryItem`. |
| `MasonryGap`       | `number \| { column: number; row: number }` | Space between items.    |

### Package exports

```typescript
import { Masonry, MasonryItem } from "@/components/masonry";

export type { MasonryGap, MasonryItemProps, MasonryProps } from "@/components/masonry";
```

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

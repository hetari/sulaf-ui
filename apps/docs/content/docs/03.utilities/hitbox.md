---
title: Hitbox
description: Grow the clickable area of a small control without moving anything on the page.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/hitbox
---

::component-preview
---

name: hitbox/basic
align: center
customize: true
---

::

`Hitbox` makes the click and touch area of an element larger. The page looks the same, because the extra area is a pseudo-element of the element itself. Use it on icon buttons, close buttons, and links that are smaller than 44px.

The root is a [Reka UI Primitive](https://reka-ui.com/docs/utilities/primitive). Use `as-child` to put the extra area on your own button, so clicks in it reach that button. Without `as-child`, `Hitbox` renders a `div`, and the extra area belongs to the `div`.

## Installation

::install-tabs{item="reka/hitbox"}
::

## Examples

### Button

::component-preview
---

name: hitbox/button
align: center
customize: true
---

::

### Sizes

Use `sm`, `default`, `lg`, or any CSS length.

::component-preview
---

name: hitbox/sizes
align: center
---

::

### Positions

Choose which sides grow.

::component-preview
---

name: hitbox/positions
align: center
---

::

### Radius

::component-preview
---

name: hitbox/radius
align: center
---

::

### Debug

Turn on `debug` to see the extra area.

::component-preview
---

name: hitbox/debug
align: center
---

::

## Layout

Import the component and wrap one interactive element with `as-child`.

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Hitbox } from "@/components/hitbox";
</script>

<template>
  <Hitbox as-child>
    <Button size="icon-sm" aria-label="Close" />
  </Hitbox>
</template>
```

## API Reference

### Hitbox

| Prop       | Type                                                                           | Default     | Description                                                                       |
| :--------- | :----------------------------------------------------------------------------- | :---------- | :-------------------------------------------------------------------------------- |
| `size`     | `'sm' \| 'default' \| 'lg' \| string`                                          | `'default'` | How far the area grows: 8px, 12px, or 16px. Any CSS length works, such as `18px`. |
| `position` | `'all' \| 'top' \| 'bottom' \| 'start' \| 'end' \| 'vertical' \| 'horizontal'` | `'all'`     | Which sides grow. `start` and `end` follow the text direction.                    |
| `radius`   | `'none' \| 'sm' \| 'md' \| 'lg' \| 'full'`                                     | `'none'`    | Corner radius of the extra area.                                                  |
| `debug`    | `boolean`                                                                      | `false`     | Shows the extra area with a dashed outline.                                       |
| `class`    | `string`                                                                       | —           | Classes on the root element.                                                      |
| `as`       | `AsTag \| Component`                                                           | `"div"`     | Element or component to render.                                                   |
| `asChild`  | `boolean`                                                                      | `false`     | Merges props onto the child element instead of rendering a wrapper.               |

| Data Attribute | Value    |
| :------------- | :------- |
| `[data-slot]`  | `hitbox` |

#### Exported types

| Name             | Shape                                                                          | Description                |
| :--------------- | :----------------------------------------------------------------------------- | :------------------------- |
| `HitboxSize`     | `'sm' \| 'default' \| 'lg'`                                                    | Named sizes (`size`).      |
| `HitboxPosition` | `'all' \| 'top' \| 'bottom' \| 'start' \| 'end' \| 'vertical' \| 'horizontal'` | Sides that grow.           |
| `HitboxRadius`   | `'none' \| 'sm' \| 'md' \| 'lg' \| 'full'`                                     | Corner radius.             |
| `HitboxProps`    | —                                                                              | Root props; see the table. |

### Package exports

```typescript
import { Hitbox } from "@/components/hitbox";

export type { HitboxPosition, HitboxProps, HitboxRadius, HitboxSize } from "@/components/hitbox";
```

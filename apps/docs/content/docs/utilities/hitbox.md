---
title: Hitbox
description: Tailwind utilities that grow the clickable area of a small control without moving anything on the page.
new: true
links:
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Checkbox: https://www.shadcn-vue.com/docs/components/checkbox
item: hitbox
---

::component-preview
---

name: hitbox/basic
align: center
customize: true
---

::

`hitbox` makes the click and touch area of an element larger. The page looks the same, because the extra area is the element's own `::after` box. Use it on icon buttons, close buttons, checkboxes and links that are smaller than 44px.

It is plain CSS: Tailwind `@utility` rules that the CLI adds to your stylesheet. There is no component and no primitive library, so it works with any base, on any element that can have an `::after` box.

## Installation

::install-tabs{item="hitbox"}
::

## Layout

Put `hitbox` on the element that handles the click. The element gets `position: relative`. If it has `overflow: hidden`, the extra area is cut off.

```vue
<template>
  <Button size="icon-sm" class="hitbox hitbox-lg rounded-full" aria-label="Close">
    <X />
  </Button>
</template>
```

Add `hitbox-debug` while you build to see the extra area, then remove it.

## API Reference

| Class                    | Effect                                                 |
| :----------------------- | :----------------------------------------------------- |
| `hitbox`                 | Grows every side by 12px. Needed by every other class. |
| `hitbox-sm`              | Grows by 8px.                                          |
| `hitbox-lg`              | Grows by 16px.                                         |
| `hitbox-size-[<length>]` | Grows by any length, such as `hitbox-size-[18px]`.     |
| `hitbox-x`               | Grows only the start and end sides.                    |
| `hitbox-y`               | Grows only the top and bottom.                         |
| `hitbox-t`, `hitbox-b`   | Grows only the top, or only the bottom.                |
| `hitbox-s`, `hitbox-e`   | Grows only the start, or only the end side.            |
| `hitbox-debug`           | Shows the extra area with a dashed outline.            |
| `after:rounded-*`        | Changes the radius of the extra area.                  |

| CSS variable    | Default | Description                                      |
| :-------------- | :------ | :----------------------------------------------- |
| `--hitbox-size` | `12px`  | How far the area grows. Set by the size classes. |

## Examples

### Button

::component-preview
---

name: hitbox/button
align: center
---

::

### Sizes

`hitbox` grows by 12px. Use `hitbox-sm` for 8px, `hitbox-lg` for 16px, or `hitbox-size-[<length>]` for any length.

::component-preview
---

name: hitbox/sizes
align: center
---

::

### Sides

Choose which sides grow. `hitbox-s` and `hitbox-e` follow the text direction. Use one side utility at a time.

::component-preview
---

name: hitbox/sides
align: center
---

::

### Radius

The extra area takes the element's radius. Change it with `after:rounded-*`.

::component-preview
---

name: hitbox/radius
align: center
---

::

---
title: Marquee
description: Content that scrolls in a loop, sideways or up and down.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/marquee
---

::component-preview
---

name: marquee/basic
align: center
customize: true
replay: true
---

::

`Marquee` repeats its content in a loop. Use it for logos, tags, or reviews. It adds copies of the content until the loop has no gap, and moves them at `speed`. The copies are hidden from screen readers and are inert: links and buttons work only in the first one. If the user turns off motion, the content stops.

## Installation

::install-tabs{item="reka/marquee"}
::callout{type="tip" title="Global CSS"}
The CLI **adds the rules from `marquee.css` to your global stylesheet**. You do not need to import a CSS file.
::
::

## Layout

Import the component and wrap your content.

```vue
<script setup lang="ts">
import { Marquee } from "@/components/marquee";
</script>

<template>
  <Marquee> Items </Marquee>
</template>
```

## API Reference

::api-reference{item="reka/marquee"}
::

## Examples

### Vertical

Set [`orientation`](#marquee) to `vertical` and give the root a height.

::component-preview
---

name: marquee/vertical
align: center
customize: true
replay: true
---

::

### Rows

Use [`reverse`](#marquee) to move two rows in opposite directions.

::component-preview
---

name: marquee/rows
align: center
customize: true
replay: true
---

::

### No animation

With [`disableAnimation`](#marquee), the loop stops and the content stays still.

::component-preview
---

name: marquee/no-animation
align: center
customize: true
replay: true
---

::

## Notes

### Marquee

The root is a [Reka UI Primitive](https://reka-ui.com/docs/utilities/primitive), so `as` can change the element. In right-to-left layouts, the direction is mirrored.

| Data Attribute             | Value                           |
| :------------------------- | :------------------------------ |
| `[data-orientation]`       | `"horizontal" \| "vertical"`    |
| `[data-reverse]`           | Present when reversed           |
| `[data-paused]`            | Present when `paused`           |
| `[data-slowing]`           | Present while slowing to a stop |
| `[data-pause-on-hover]`    | Present when `pauseOnHover`     |
| `[data-fade]`              | Present when the ends fade      |
| `[data-disable-animation]` | Present when animation is off   |

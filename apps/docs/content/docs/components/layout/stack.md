---
title: Stack
description: Items piled on top of each other that fan out into a list on hover.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/stack
---

::component-preview
---

name: stack/basic
customize: true
replay: true
---

::

`Stack` piles its items on top of each other. The items fan out into a list when you set `expanded`, or, with `expandOnHover`, when the pointer or focus is inside. Use it for notifications or any short list that should stay small until the user looks at it.

## Installation

::install-tabs{item="reka/stack"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { Stack, StackItem } from "@/components/stack";
</script>

<template>
  <Stack>
    <StackItem />
  </Stack>
</template>
```

## API Reference

::api-reference{item="reka/stack"}
::

## Notes

### Stack

It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`. Each child of `Stack` is one item in the pile. A child can be any element, so `StackItem` is optional.

The stack stays open while a mouse button is held down inside it. On touch, with `expandOnHover`, a tap opens it and a tap outside closes it. A collapsed item taller than the first one is cut to the same height. Items that are not shown are hidden from keyboard and screen reader users. With reduced motion, the items only fade.

| Data Attribute | Value                       |
| :------------- | :-------------------------- |
| `[data-state]` | `"expanded" \| "collapsed"` |
| `[data-side]`  | `"top" \| "bottom"`         |

### StackItem

A card with a border and padding. It takes `as`, `asChild`, and `class`. Use your own element for another look.

| Data Attribute | Value                       |
| :------------- | :-------------------------- |
| `[data-state]` | `"expanded" \| "collapsed"` |

#### Functions

| Function              | Returns            | Description                    |
| :-------------------- | :----------------- | :----------------------------- |
| `useStackRootContext` | `StackRootContext` | Call it in a child of `Stack`. |

## Examples

### Side

Set `side` to choose where the hidden items peek out. Leave room on that side, because the open stack does not push the page.

::component-preview
---

name: stack/side
customize: true
align: center
replay: true
---

::

### Controlled

Without `expandOnHover`, use `v-model:expanded` to open and close the stack.

::component-preview
---

name: stack/controlled
customize: true
align: center
replay: true
---

::

### Add and remove

Give each item its own `key`. A new item drops onto the pile, and a removed one goes back the same way.

::component-preview
---

name: stack/dynamic
customize: true
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the items jump into place instead of sliding, scaling and fading.

::component-preview
---

name: stack/no-animation
align: center
customize: true
replay: true
---

::

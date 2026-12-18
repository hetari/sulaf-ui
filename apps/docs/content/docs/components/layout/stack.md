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

### Stack

It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`. Each child of `Stack` is one item in the pile. A child can be any element, so `StackItem` is optional.

| Prop                | Type                | Default    | Description                                                               |
| :------------------ | :------------------ | :--------- | :------------------------------------------------------------------------ |
| `expanded`          | `boolean`           | —          | Open state. Use with `v-model:expanded`.                                  |
| `defaultExpanded`   | `boolean`           | `false`    | Open state at start.                                                      |
| `side`              | `"top" \| "bottom"` | `"bottom"` | The side the hidden items peek out from.                                  |
| `itemCount`         | `number`            | `3`        | How many items show when collapsed.                                       |
| `expandedItemCount` | `number`            | all        | How many items show when expanded.                                        |
| `gap`               | `number`            | `8`        | Space between the items when expanded, px.                                |
| `scale`             | `number`            | `0.05`     | How much smaller each item behind the first one gets.                     |
| `offset`            | `number`            | `10`       | How far each item behind the first one moves when collapsed, px.          |
| `expandOnHover`     | `boolean`           | `false`    | Expand when a mouse or focus is inside. Otherwise use `v-model:expanded`. |
| `disableAnimation`  | `boolean`           | `false`    | Turns all animation off. Reduced motion is followed even when `false`.    |
| `class`             | `string`            | —          | Classes on the root.                                                      |

| Emit              | Payload   | Description             |
| :---------------- | :-------- | :---------------------- |
| `update:expanded` | `boolean` | The open state changed. |

The stack stays open while a mouse button is held down inside it. Items that are not shown are hidden from keyboard and screen reader users. With reduced motion, the items only fade.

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

#### Exported types

| Name               | Shape                                                                                                              | Description                    |
| :----------------- | :----------------------------------------------------------------------------------------------------------------- | :----------------------------- |
| `StackProps`       | `PrimitiveProps` and the props above                                                                               | See **Stack**.                 |
| `StackEmits`       | `{ "update:expanded" }`                                                                                            | See **Stack**.                 |
| `StackSide`        | `"top" \| "bottom"`                                                                                                | Value of `side`.               |
| `StackItemProps`   | `{ as, asChild, class }`                                                                                           | See **StackItem**.             |
| `StackRootContext` | `{ side, itemCount, expandedItemCount, gap, scale, offset, expanded, disableAnimation, animated, sizes, setSize }` | State shared by all the parts. |

### Package exports

```typescript
import { Stack, StackItem, useStackRootContext } from "@/components/stack";

export type {
  StackEmits,
  StackItemProps,
  StackProps,
  StackRootContext,
  StackSide,
} from "@/components/stack";
```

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

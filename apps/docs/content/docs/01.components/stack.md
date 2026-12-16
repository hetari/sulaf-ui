---
title: Stack
description: Items piled on top of each other that fan out into a list on hover.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
    useForwardExpose: https://reka-ui.com/docs/utilities/use-forward-expose
    useForwardProps: https://reka-ui.com/docs/utilities/use-forward-props
  VueUse:
    useElementSize: https://vueuse.org/core/useElementSize/
    useEventListener: https://vueuse.org/core/useEventListener/
    useVModel: https://vueuse.org/core/useVModel/
    reactiveOmit: https://vueuse.org/shared/reactiveomit/
item: reka/stack
---

::component-preview
---

name: stack/basic
customize: true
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

::item-docs{name="reka/stack"}
::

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
| `class`             | `string`            | —          | Classes on the root.                                                      |

| Emit              | Payload   | Description             |
| :---------------- | :-------- | :---------------------- |
| `update:expanded` | `boolean` | The open state changed. |

The stack stays open while a pointer is held down inside it. The motion stops if the user turns off motion. Items that are not shown are hidden from keyboard and screen reader users.

### StackItem

A card with a border and padding. It takes `as`, `asChild`, and `class`. Replace it with your own element if you want another look.

#### Functions

| Function              | Returns            | Description                    |
| :-------------------- | :----------------- | :----------------------------- |
| `useStackRootContext` | `StackRootContext` | Call it in a child of `Stack`. |

#### Exported types

| Name               | Shape                                                                                  | Description                    |
| :----------------- | :------------------------------------------------------------------------------------- | :----------------------------- |
| `StackProps`       | `PrimitiveProps` and the props above                                                   | See **Stack**.                 |
| `StackEmits`       | `{ "update:expanded" }`                                                                | See **Stack**.                 |
| `StackSide`        | `"top" \| "bottom"`                                                                    | Value of `side`.               |
| `StackItemProps`   | `{ as, asChild, class }`                                                               | See **StackItem**.             |
| `StackRootContext` | `{ side, itemCount, expandedItemCount, gap, scale, offset, expanded, sizes, setSize }` | State shared by all the parts. |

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
---

::

### Controlled

Without `expandOnHover`, use `v-model:expanded` to open and close the stack.

::component-preview
---

name: stack/controlled
customize: true
align: center
---

::

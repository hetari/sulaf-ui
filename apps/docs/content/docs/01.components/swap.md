---
title: Swap
description: Swap between two states with a click or on hover, with four animations.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
    useForwardProps: https://reka-ui.com/docs/utilities/use-forward-props
    createContext: https://reka-ui.com/docs/utilities/create-context
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveomit/
    useClipboard: https://vueuse.org/core/useClipboard/
item: reka/swap
---

::component-preview
---

name: swap/basic
align: center
customize: true
---

::

`Swap` shows one of two parts and animates to the other. Use it for icon toggles, such as sun and moon, menu and close, or copy and check. The root takes the size of the part that shows.

The root is a [Reka UI Primitive](https://reka-ui.com/docs/utilities/primitive), so `as` can make it a native `button`.

## Installation

::install-tabs{item="reka/swap"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { Swap, SwapOff, SwapOn } from "@/components/swap";
</script>

<template>
  <Swap>
    <SwapOn />
    <SwapOff />
  </Swap>
</template>
```

## API Reference

::item-docs{name="reka/swap"}
::

### Swap

It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`.

| Prop             | Type                                      | Default   | Description                                           |
| :--------------- | :---------------------------------------- | :-------- | :---------------------------------------------------- |
| `swapped`        | `boolean`                                 | —         | Swapped state. Use with `v-model:swapped`.            |
| `defaultSwapped` | `boolean`                                 | `false`   | Swapped state at start.                               |
| `activationMode` | `"click" \| "hover"`                      | `"click"` | Swap on click, or while the pointer is over the root. |
| `animation`      | `"fade" \| "rotate" \| "flip" \| "scale"` | `"fade"`  | How the two parts change.                             |
| `disabled`       | `boolean`                                 | `false`   | Stops the swap from changing.                         |
| `class`          | `string`                                  | —         | Classes on the root.                                  |

| Emit             | Payload   | Description                |
| :--------------- | :-------- | :------------------------- |
| `update:swapped` | `boolean` | The swapped state changed. |

| Slot      | Props              |
| :-------- | :----------------- |
| `default` | `swapped: boolean` |

`SwapOn` shows when the state is on. `SwapOff` shows when it is off. The hidden part gets `aria-hidden`.

In `click` mode the root is a `button` with `aria-pressed`, so give it an `aria-label` when it holds only an icon. In `hover` mode the root has no role and is not in the tab order, so people who use a keyboard see only `SwapOff`. Keep the hover swap decorative. On a touch screen, a tap swaps in both modes. Hover works for a mouse only.

If the user turns off motion, the parts change with no animation.

### SwapOn and SwapOff

Each part takes `as`, `asChild`, and `class`. The part that is not active is taken out of the flow with `absolute`, so the two overlap. It is invisible and ignores the pointer. Add `flex` and `gap-*` on a part to put an icon next to a label.

#### Functions

| Function         | Returns           | Description                   |
| :--------------- | :---------------- | :---------------------------- |
| `useSwapContext` | `SwapRootContext` | Call it in a child of `Swap`. |

#### Exported types

| Name                 | Shape                                     | Description                    |
| :------------------- | :---------------------------------------- | :----------------------------- |
| `SwapProps`          | `PrimitiveProps` and the props above      | See **Swap**.                  |
| `SwapEmits`          | `{ "update:swapped" }`                    | See **Swap**.                  |
| `SwapActivationMode` | `"click" \| "hover"`                      | Value of `activationMode`.     |
| `SwapAnimation`      | `"fade" \| "rotate" \| "flip" \| "scale"` | Value of `animation`.          |
| `SwapOnProps`        | `{ as, asChild, class }`                  | See **SwapOn and SwapOff**.    |
| `SwapOffProps`       | `{ as, asChild, class }`                  | See **SwapOn and SwapOff**.    |
| `SwapRootContext`    | `{ swapped }`                             | State shared by all the parts. |

### Package exports

```typescript
import { Swap, SwapOff, SwapOn, useSwapContext } from "@/components/swap";

export type {
  SwapActivationMode,
  SwapAnimation,
  SwapEmits,
  SwapOffProps,
  SwapOnProps,
  SwapProps,
  SwapRootContext,
} from "@/components/swap";
```

## Examples

### Animations

Set `animation` to `fade`, `rotate`, `flip`, or `scale`.

::component-preview
---

name: swap/animations
align: center
---

::

### Hover

Set `activation-mode="hover"` to swap while the pointer is over the element. Use it for decoration only. The parts fill the size of the root, so they can hold large content.

::component-preview
---

name: swap/flip-card
align: center
customize: true
---

::

### Controlled

Use `v-model:swapped` to read and set the state from outside.

::component-preview
---

name: swap/controlled
align: center
---

::

### Icon and label

Put an icon next to a label in each part. The root changes width with the part that shows. Give it a fixed width if the layout must not move.

::component-preview
---

name: swap/bookmark
align: center
---

::

### Copy button

Drive the swap from outside. It follows `copied` and goes back by itself after two seconds.

::component-preview
---

name: swap/copy-button
align: center
---

::

### Disabled

A disabled swap ignores click, hover, and keys, and it leaves the tab order.

::component-preview
---

name: swap/disabled
align: center
---

::

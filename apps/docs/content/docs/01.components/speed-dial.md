---
title: Speed Dial
description: A floating action button that opens a set of actions.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
    useForwardExpose: https://reka-ui.com/docs/utilities/use-forward-expose
    useForwardProps: https://reka-ui.com/docs/utilities/use-forward-props
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Sonner: https://www.shadcn-vue.com/docs/components/sonner
  VueUse:
    onClickOutside: https://vueuse.org/core/onClickOutside/
    useEventListener: https://vueuse.org/core/useEventListener/
    useMutationObserver: https://vueuse.org/core/useMutationObserver/
    useTimeoutFn: https://vueuse.org/shared/useTimeoutFn/
    useVModel: https://vueuse.org/core/useVModel/
    reactiveOmit: https://vueuse.org/shared/reactiveomit/
item: reka/speed-dial
---

::component-preview
---

name: speed-dial/basic
customize: true
---

::

`SpeedDial` is a round button that opens a short list of actions. The actions slide out one after the other. Use it for the main actions of a screen, such as share, copy, and like.

## Installation

::install-tabs{item="reka/speed-dial"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  SpeedDial,
  SpeedDialAction,
  SpeedDialContent,
  SpeedDialItem,
  SpeedDialLabel,
  SpeedDialTrigger,
} from "@/components/speed-dial";
</script>

<template>
  <SpeedDial>
    <SpeedDialContent>
      <SpeedDialItem>
        <SpeedDialLabel />
        <SpeedDialAction />
      </SpeedDialItem>
    </SpeedDialContent>
    <SpeedDialTrigger />
  </SpeedDial>
</template>
```

## API Reference

::item-docs{name="reka/speed-dial"}
::

### SpeedDial

It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`.

| Prop             | Type                                     | Default   | Description                                          |
| :--------------- | :--------------------------------------- | :-------- | :--------------------------------------------------- |
| `open`           | `boolean`                                | —         | Open state. Use with `v-model:open`.                 |
| `defaultOpen`    | `boolean`                                | `false`   | Open state at start.                                 |
| `side`           | `"top" \| "right" \| "bottom" \| "left"` | `"top"`   | Where the actions open, relative to the trigger.     |
| `activationMode` | `"click" \| "hover"`                     | `"click"` | Open on click, or when the pointer is over the dial. |
| `delay`          | `number`                                 | `150`     | Milliseconds before a hover opens the dial.          |
| `disabled`       | `boolean`                                | `false`   | Stops the dial from opening.                         |
| `class`          | `string`                                 | —         | Classes on the root.                                 |

| Emit          | Payload   | Description             |
| :------------ | :-------- | :---------------------- |
| `update:open` | `boolean` | The open state changed. |

| Slot      | Props           |
| :-------- | :-------------- |
| `default` | `open: boolean` |

The dial closes on `Escape`, on a click outside, and when focus leaves it. Hover opening works for a mouse only. On touch screens, tap the trigger.

### SpeedDialTrigger

A [shadcn-vue Button](https://www.shadcn-vue.com/docs/components/button). Give it an `aria-label`, because it holds only an icon. The `default` slot gets `open`, so you can turn a plus into a cross.

| Prop       | Type             | Default     | Description                |
| :--------- | :--------------- | :---------- | :------------------------- |
| `variant`  | Button `variant` | `"default"` | Button style.              |
| `size`     | Button `size`    | `"icon-lg"` | Button size.               |
| `disabled` | `boolean`        | —           | Disables only the trigger. |
| `class`    | `string`         | —           | Classes on the button.     |

### SpeedDialContent

The box that holds the items. It is always in the page. Closed actions are hidden, so keyboard and screen reader users skip them.

| Prop      | Type     | Default | Description                                    |
| :-------- | :------- | :------ | :--------------------------------------------- |
| `offset`  | `number` | `8`     | Space between the trigger and the actions, px. |
| `gap`     | `number` | `8`     | Space between the actions, px.                 |
| `stagger` | `number` | `50`    | Milliseconds between one action and the next.  |
| `class`   | `string` | —       | Classes on the box.                            |

Each action gets `--speed-dial-index`, and the box gets `--speed-dial-count`. The closest action has index `0`. The animation stops if the user turns off motion.

### SpeedDialItem

Holds one action, and an optional label. It takes `as`, `asChild`, and `class`.

### SpeedDialAction

A round [shadcn-vue Button](https://www.shadcn-vue.com/docs/components/button). Give it an `aria-label`, unless the item has a `SpeedDialLabel`.

| Prop      | Type             | Default     | Description            |
| :-------- | :--------------- | :---------- | :--------------------- |
| `variant` | Button `variant` | `"outline"` | Button style.          |
| `size`    | Button `size`    | `"icon-lg"` | Button size.           |
| `class`   | `string`         | —           | Classes on the button. |

| Emit     | Payload      | Description                                                      |
| :------- | :----------- | :--------------------------------------------------------------- |
| `select` | `MouseEvent` | The action was clicked. Call `preventDefault()` to keep it open. |

### SpeedDialLabel

Text next to an action. It names the action for screen readers. Put it before the action for `top` and `bottom`. It takes `as`, `asChild`, and `class`.

#### Functions

| Function                  | Returns                | Description                        |
| :------------------------ | :--------------------- | :--------------------------------- |
| `useSpeedDialRootContext` | `SpeedDialRootContext` | Call it in a child of `SpeedDial`. |
| `useSpeedDialItemContext` | `SpeedDialItemContext` | Call it in a child of an item.     |

#### Exported types

| Name                      | Shape                                             | Description                    |
| :------------------------ | :------------------------------------------------ | :----------------------------- |
| `SpeedDialProps`          | `PrimitiveProps` and the props above              | See **SpeedDial**.             |
| `SpeedDialEmits`          | `{ "update:open" }`                               | See **SpeedDial**.             |
| `SpeedDialSide`           | `"top" \| "right" \| "bottom" \| "left"`          | Value of `side`.               |
| `SpeedDialActivationMode` | `"click" \| "hover"`                              | Value of `activationMode`.     |
| `SpeedDialTriggerProps`   | `{ variant, size, disabled, as, asChild, class }` | See **SpeedDialTrigger**.      |
| `SpeedDialContentProps`   | `{ offset, gap, stagger, as, asChild, class }`    | See **SpeedDialContent**.      |
| `SpeedDialItemProps`      | `{ as, asChild, class }`                          | See **SpeedDialItem**.         |
| `SpeedDialActionProps`    | `{ variant, size, disabled, as, asChild, class }` | See **SpeedDialAction**.       |
| `SpeedDialActionEmits`    | `{ select }`                                      | See **SpeedDialAction**.       |
| `SpeedDialLabelProps`     | `{ as, asChild, class }`                          | See **SpeedDialLabel**.        |
| `SpeedDialRootContext`    | `{ open, side, disabled, contentId, setOpen }`    | State shared by all the parts. |
| `SpeedDialItemContext`    | `{ labelId, hasLabel }`                           | State of one item.             |

### Package exports

```typescript
import {
  SpeedDial,
  SpeedDialAction,
  SpeedDialContent,
  SpeedDialItem,
  SpeedDialLabel,
  SpeedDialTrigger,
  useSpeedDialItemContext,
  useSpeedDialRootContext,
} from "@/components/speed-dial";

export type {
  SpeedDialActionEmits,
  SpeedDialActionProps,
  SpeedDialActivationMode,
  SpeedDialContentProps,
  SpeedDialEmits,
  SpeedDialItemContext,
  SpeedDialItemProps,
  SpeedDialLabelProps,
  SpeedDialProps,
  SpeedDialRootContext,
  SpeedDialSide,
  SpeedDialTriggerProps,
} from "@/components/speed-dial";
```

## Examples

The demos show a toast when you click an action. They use `toast` from `vue-sonner` and the shadcn-vue [Sonner](https://www.shadcn-vue.com/docs/components/sonner) `Toaster`. To run them in your app, install it with `npx shadcn-vue@latest add sonner`. The component itself does not need it.

### Labels and hover

Add a `SpeedDialLabel` to each item, and set `activationMode="hover"`.

::component-preview
---

name: speed-dial/labels
customize: true
align: center
---

::

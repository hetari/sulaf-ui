---
title: Speed Dial
description: A floating action button that opens a set of actions.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/speed-dial
---

::component-preview
---

name: speed-dial/basic
customize: true
replay: true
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

::api-reference{item="reka/speed-dial"}
::

## Notes

### SpeedDial

It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`.

The dial closes on `Escape`, on a click outside, and when focus leaves it. Hover opens the dial for a mouse only. On touch screens, tap the trigger.

| Data Attribute    | Value                                    |
| :---------------- | :--------------------------------------- |
| `[data-state]`    | `"open" \| "closed"`                     |
| `[data-side]`     | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-disabled]` | Present when `disabled`.                 |

### SpeedDialTrigger

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button).

Give it an `aria-label`, because it holds only an icon. The `default` slot gets `open`, so you can turn a plus into a cross.

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

### SpeedDialContent

The box that holds the items. It is always in the page. Closed actions are hidden, so keyboard and screen reader users skip them.

Each action gets `--speed-dial-index`, and the box gets `--speed-dial-count`. The closest action has index `0`. The animation stops if the user turns off motion, or with `disableAnimation` on `SpeedDial`.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |

### SpeedDialItem

Holds one action, and an optional label. It takes `as`, `asChild`, and `class`.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |

### SpeedDialAction

A round [Button](https://www.shadcn-vue.com/docs/components/button). Give it an `aria-label`, unless the item has a `SpeedDialLabel`.

### SpeedDialLabel

Text next to an action. It names the action for screen readers. Put it before the action for `top` and `bottom`. It takes `as`, `asChild`, and `class`.

## Examples

The demos show a toast when you click an action. They use `toast` from `vue-sonner` and the shadcn-vue [Sonner](https://www.shadcn-vue.com/docs/components/sonner) `Toaster`. To run them in your app, install it with `npx shadcn-vue@latest add sonner`. The component itself does not need it.

### Labels and hover

Add a `SpeedDialLabel` to each item, and set `activationMode="hover"`.

::component-preview
---

name: speed-dial/labels
customize: true
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the actions and the plus icon change at once, without sliding, fading, or turning.

::component-preview
---

name: speed-dial/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/).

| Key                  | Description                                              |
| :------------------- | :------------------------------------------------------- |
| `Enter`, `Space`     | On the trigger, opens or closes the actions.             |
| `Tab`, `Shift + Tab` | Moves between the actions. Leaving them closes the dial. |
| `Escape`             | Closes the dial and moves focus to the trigger.          |

---
title: Card Group
description: A pile of cards that spreads on hover, in five variants.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/card-group
---

::component-preview
---

name: card-group/basic
align: center
customize: true
replay: true
---

::

`CardGroup` piles its children and spreads them when you point at the group. Use it to show a few cards as one object. For cards that people read or compare, lay them out flat.

## Installation

::install-tabs{item="reka/card-group"}
::

## Layout

Import the parts and compose them together. The last child is on top.

```vue
<script setup lang="ts">
import { CardGroup, CardGroupCard } from "@/components/card-group";
</script>

<template>
  <CardGroup>
    <CardGroupCard />
    <CardGroupCard />
  </CardGroup>
</template>
```

`CardGroupCard` is the card surface. You can use another child, but give it its own fill, radius and shadow. Cards fill one column, `20rem` wide at most, or `12rem` for `fan`.

The group does not push the page when it spreads, so it has padding on all sides. A spread `fan` or `cascade` with four or more cards can still overflow a tight container. Then use a smaller `expandedGap`, or set the column or padding with `class`.

## API Reference

::api-reference{item="reka/card-group"}
::

## Examples

### Wallet

`wallet` tucks the cards into a pocket, so each one shows its top edge. It suits business cards, passes and tickets. Put the name in the first row.

:::component-preview
---

name: card-group/wallet
align: center
customize: true
replay: true
---

:::

### Fan

Choose `variant` by what people need to see. The default, `isometric`, shows the cards as layers of one thing. Only this variant uses `tilt` and `rotate`.

`fan` holds the cards in an arc, like a hand of cards. It suits a few tall cards, such as plans.

::component-preview
---

name: card-group/fan
align: center
customize: true
replay: true
---

::

### Cascade

`cascade` steps the cards diagonally. It suits steps in an order, such as the stages of a post.

::component-preview
---

name: card-group/cascade
align: center
customize: true
replay: true
---

::

### Stack

`stack` piles the cards straight down. It suits cards with a title row at the top. Use a larger `gap` so that each row stays visible.

::component-preview
---

name: card-group/stack
align: center
customize: true
replay: true
---

::

### Spread from a button

Touch screens have no hover. Set `expanded` to spread the group from your own control.

::component-preview
---

name: card-group/expanded
align: center
customize: true
replay: true
---

::

### Credit cards

The group works with [Credit Card](/docs/components/data-display/credit-card).

::component-preview
---

name: credit-card/group
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the cards are in place at once and jump when they spread.

::component-preview
---

name: card-group/no-animation
align: center
customize: true
replay: true
---

::

## Notes

### CardGroup

The card you point at, or that has keyboard focus, slides out. Click it, or press `Enter` or `Space`, to bring it to the top. Set `selectable` to `false` to turn this off, or use `v-model:active` to follow or set the top card.

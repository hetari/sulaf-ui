---
title: Credit Card
description: A payment card in the colors of its network that flips to show the security code.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/credit-card
---

::component-preview
---

name: credit-card/basic
align: center
customize: true
replay: true
---

::

Use `CreditCard` to show a saved card, or a preview of the card someone types. The front has the number, name and expiry date, and the back has the security code. It only shows details, so collect them with the fields of your payment provider.

## Installation

::install-tabs{item="reka/credit-card"}
::

## Layout

Import the component. It takes the width you give it, up to `20rem`.

```vue
<script setup lang="ts">
import { CreditCard } from "@/components/credit-card";
</script>

<template>
  <CreditCard />
</template>
```

## API Reference

::api-reference{item="reka/credit-card"}
::

## Examples

### Networks

The first digits of the number pick the colors and the mark for Visa, Mastercard, American Express and Discover. Any other number gives a gray card with no mark. The marks are trademarks of their owners.

::component-preview
---

name: credit-card/networks
align: center
customize: true
replay: true
---

::

### Card form

The preview follows what you type. It turns over while the security code field has focus. When you leave the number field, the form checks the number and shows an error if it is not valid.

::component-preview
---

name: credit-card/form
align: center
customize: true
replay: true
---

::

### Card group

Put three or four cards in a [Card Group](/docs/components/layout/card-group) for a wallet stack. It is a separate item, so install it first.

::component-preview
---

name: credit-card/group
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the card changes side at once.

::component-preview
---

name: credit-card/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

With `flippable`, the card has a toggle button that follows the [button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/).

| Key               | Description              |
| :---------------- | :----------------------- |
| `Enter` / `Space` | Turns the card over.     |
| `Tab`             | Moves focus to the card. |

Screen readers read only the side that shows.

## Notes

### cardNumberSchema

`cardNumberSchema` is [zod](https://zod.dev)'s `z.creditCard()`. It accepts 12 to 19 digits that pass the Luhn check, with or without spaces and dashes. It does not show that the card exists, so let your payment provider check that. It needs zod 4.6 or later.

```ts
import { cardNumberSchema } from "@/components/credit-card";

cardNumberSchema.safeParse("4242 4242 4242 4242").success; // true
```

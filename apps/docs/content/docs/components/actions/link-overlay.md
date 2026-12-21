---
title: Link Overlay
description: Make a whole card clickable through one real link, while the buttons and links inside keep their own clicks.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/link-overlay
---

::component-preview
---

name: link-overlay/basic
align: center
---

::

Link Overlay makes a whole card open one page, without an `<a>` around the card. The title stays the real link, and a layer stretched from it covers the card. Other links and buttons in the card keep their own clicks. Use it for blog posts, products and any card that opens one page.

## Installation

::install-tabs{item="reka/link-overlay"}
::

## Layout

Wrap the card in `LinkBox`, and make its title the one `LinkOverlay`.

```vue
<script setup lang="ts">
import { LinkBox, LinkOverlay } from "@/components/link-overlay";
</script>

<template>
  <LinkBox>
    <LinkOverlay href="/post">Title</LinkOverlay>
  </LinkBox>
</template>
```

## API Reference

::api-reference{item="reka/link-overlay"}
::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Link pattern](https://www.w3.org/WAI/ARIA/apg/patterns/link/).

| Key     | Description                                      |
| :------ | :----------------------------------------------- |
| `Tab`   | Moves focus to the link, then to other controls. |
| `Enter` | Opens the link that has focus.                   |

## Notes

### LinkOverlay

For router links, set `as-child` on `LinkOverlay`, and put `RouterLink` or `NuxtLink` inside.

```vue
<LinkOverlay as-child>
  <NuxtLink to="/post">Title</NuxtLink>
</LinkOverlay>
```

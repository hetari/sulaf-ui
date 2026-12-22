---
title: Shine Border
description: A soft shine that moves over the border of its parent.
new: true
component: true
item: reka/shine-border
---

::component-preview
---

name: shine-border/basic
align: center
customize: true
replay: true
---

::

`ShineBorder` moves a soft gradient over the border of the element it sits in. Use it as a quiet highlight on a card or a form. For one sharp light that travels around, use [Border Beam](/docs/components/animation/border-beam).

## Installation

::install-tabs{item="reka/shine-border"}
::callout{type="tip" title="Global CSS"}
The CLI **adds the rules from `shine-border.css` to your global stylesheet**. You do not need to import a CSS file.
::
::

## Layout

Put `ShineBorder` inside an element with `relative`. It takes the corner radius of that element.

```vue
<script setup lang="ts">
import { ShineBorder } from "@/components/shine-border";
</script>

<template>
  <div class="relative rounded-xl">
    Content
    <ShineBorder />
  </div>
</template>
```

## API Reference

::api-reference{item="reka/shine-border"}
::

## Examples

### No animation

With `disableAnimation`, the shine does not move.

::component-preview
---

name: shine-border/no-animation
align: center
customize: true
replay: true
---

::

## Notes

The shine is decoration and is hidden from screen readers.

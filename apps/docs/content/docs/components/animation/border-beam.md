---
title: Border Beam
description: A short light that travels around the border of its parent.
new: true
component: true
item: reka/border-beam
---

::component-preview
---

name: border-beam/basic
align: center
customize: true
replay: true
---

::

`BorderBeam` sends a short light around the border of the element it sits in. Use it to draw the eye to one card or button. For a soft glow over the whole border, use [Shine Border](/docs/components/animation/shine-border).

## Installation

::install-tabs{item="reka/border-beam"}
::

## Layout

Put `BorderBeam` inside an element with `relative` and `overflow-hidden`. It takes the corner radius of that element.

```vue
<script setup lang="ts">
import { BorderBeam } from "@/components/border-beam";
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border">
    Content
    <BorderBeam />
  </div>
</template>
```

## API Reference

::api-reference{item="reka/border-beam"}
::

## Examples

### Two beams

Add two `BorderBeam` components to one element. This demo starts the second one half a turn ahead with `delay`.

::component-preview
---

name: border-beam/two
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the light stands still. Use `initialOffset` to set where it stands.

::component-preview
---

name: border-beam/no-animation
align: center
customize: true
replay: true
---

::

## Notes

`class` and `style` go to the moving light, not to the border. Screen readers skip the light.

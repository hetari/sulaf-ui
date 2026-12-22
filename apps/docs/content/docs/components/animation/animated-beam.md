---
title: Animated Beam
description: A light that travels along a line from one element to another.
new: true
component: true
item: reka/animated-beam
---

::component-preview
---

name: animated-beam/basic
align: center
customize: true
replay: true
---

::

`AnimatedBeam` draws a line between two elements and slides a gradient light along it, to show that something moves from one to the other. For a light around the border of one element, use [Border Beam](/docs/components/animation/border-beam).

## Installation

::install-tabs{item="reka/animated-beam"}
::

## Layout

`AnimatedBeam` fills its parent, so give the parent `relative`. Put it before the two ends. Give each end `relative` and a background, so it covers the line.

```vue
<script setup lang="ts">
import { useTemplateRef } from "vue";

import { AnimatedBeam } from "@/components/animated-beam";

const a = useTemplateRef("a");
const b = useTemplateRef("b");
</script>

<template>
  <div class="relative flex justify-between">
    <AnimatedBeam :from="a" :to="b" />
    <div ref="a" class="relative bg-background">A</div>
    <div ref="b" class="relative bg-background">B</div>
  </div>
</template>
```

## API Reference

::api-reference{item="reka/animated-beam"}
::

## Examples

### Reverse

With `reverse`, the light travels from right to left. This demo also sets its own colors and a shorter `duration`.

::component-preview
---

name: animated-beam/reverse
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the light stands still over the whole line. Reduced motion does the same.

::component-preview
---

name: animated-beam/no-animation
align: center
customize: true
replay: true
---

::

## Notes

The line joins the centers of `from` and `to`. It is drawn again when the box, the window, or an end changes size.

The line does not follow an end that a CSS animation, transition, or hover style moves. In a parent with a CSS `scale`, the line is in the wrong place.

The light slides sideways, so put the ends left and right of each other, not one above the other. It moves from left to right, also in a right-to-left page. Use `reverse` to send it the other way.

The line is decoration, so say in text what is connected.

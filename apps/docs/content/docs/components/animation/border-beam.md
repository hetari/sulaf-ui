---
title: Border Beam
description: An animated conic gradient clipped to the border of any element. Set colors, duration, and reveal modes.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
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

`BorderBeam` draws a rotating conic gradient on the border of its content. Use it on a card, a button, or any rounded container. The ring takes the corner radius of the root. It hides if the user turns off motion.

The root is a [Reka UI Primitive](https://reka-ui.com/docs/utilities/primitive), so `as` can make it a shadcn-vue [Card](https://www.shadcn-vue.com/docs/components/card) or [Button](https://www.shadcn-vue.com/docs/components/button). In right-to-left layouts, the ring is mirrored.

## Installation

::install-tabs{item="reka/border-beam"}
::callout{type="tip" title="Global CSS"}
The CLI **adds the rules from `border-beam.css` to your global stylesheet**. You do not need to import a CSS file.
::
::

## Layout

Import the component and wrap your content.

```vue
<script setup lang="ts">
import { BorderBeam } from "@/components/border-beam";
</script>

<template>
  <BorderBeam> Content </BorderBeam>
</template>
```

## API Reference

::api-reference{item="reka/border-beam"}
::

## Examples

### Hover reveal

The ring shows on hover. [`show-on-touch`](#borderbeam) keeps it visible on touch screens.

::component-preview
---

name: border-beam/hover
customize: true
replay: true
---

::

### Press reveal

The ring shows while you press the button.

::component-preview
---

name: border-beam/press
customize: true
replay: true
---

::

### Comet

Two colors make a comet. Change its shape with [`length`](#borderbeam) and [`lengthEnd`](#borderbeam).

::component-preview
---

name: border-beam/comet
customize: true
replay: true
---

::

### Spectrum

Three or more colors fill the full ring.

::component-preview
---

name: border-beam/spectrum
customize: true
replay: true
---

::

### Gradient function

Use [`buildBorderBeamGradient`](#functions) to paint the same gradient on your own element. Put it inside `BorderBeam`, and it turns with the ring. This demo adds a glow behind the card.

::component-preview
---

name: border-beam/gradient
customize: true
replay: true
---

::

### Theme palettes

Pass [`color`](#borderbeam) as `{ light, dark }` to use different colors in each theme.

::component-preview
---

name: border-beam/theme
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the beam stops turning, and the ring shows and hides without a fade.

::component-preview
---

name: border-beam/no-animation
align: center
customize: true
replay: true
---

::

## Notes

### BorderBeam

| Data Attribute     | Value                                                     |
| :----------------- | :-------------------------------------------------------- |
| `[data-paused]`    | Present when `duration` is `0`                            |
| `[data-animate]`   | Present unless `disableAnimation` is set                  |
| `[data-offscreen]` | Present while the beam is out of view, and its turn waits |
| `[data-reveal-on]` | `hover` or `press`, when set                              |

#### Functions

| Function                  | Parameters                                                                                                   | Returns  | Description                                                                                                                       |
| :------------------------ | :----------------------------------------------------------------------------------------------------------- | :------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| `buildBorderBeamGradient` | `colors`: `BorderBeamColorStops`, `length`: `number`, `mode?`: `BorderBeamColorMode`, `lengthEnd?`: `number` | `string` | `conic-gradient(...)` string for an element inside `BorderBeam`. It follows the ring angle. Outside `BorderBeam`, it stays still. |

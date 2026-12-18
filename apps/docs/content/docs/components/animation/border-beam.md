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

## API Reference

### BorderBeam

| Prop               | Type                             | Default      | Description                                                                                                                                                                 |
| :----------------- | :------------------------------- | :----------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`            | `BorderBeamColor`                | `#41b883`    | One color, a list of colors, or a `{ light, dark }` object. A color is a CSS string or a Reka UI `Color`. `var(--token)` works too. `dark` applies under the `.dark` class. |
| `length`           | `number`                         | `10`         | Position of the first comet color, in percent of the turn. A higher value makes a longer comet. Spectrum ignores it.                                                        |
| `lengthEnd`        | `number`                         | _(computed)_ | Position of the last comet color, in percent. Used with two or more colors. Defaults to `length + 6` per extra color, up to 100.                                            |
| `thickness`        | `number`                         | `1`          | Ring thickness in pixels.                                                                                                                                                   |
| `duration`         | `number`                         | `5`          | Seconds for one turn. `0` stops the beam.                                                                                                                                   |
| `delay`            | `number`                         | `0`          | Animation delay in seconds. A negative value starts the turn partway.                                                                                                       |
| `revealOn`         | `'always' \| 'hover' \| 'press'` | `'always'`   | With `hover` or `press`, the ring shows only on that action or on keyboard focus inside the root.                                                                           |
| `showOnTouch`      | `boolean`                        | `false`      | With `reveal-on="hover"`, keeps the ring visible on devices that cannot hover.                                                                                              |
| `colorMode`        | `'comet' \| 'spectrum'`          | _(auto)_     | Gradient layout. If you omit it, three or more colors use spectrum, and fewer use comet.                                                                                    |
| `disableAnimation` | `boolean`                        | `false`      | Turns all animation off: the beam stands still, and the ring shows without a fade. Reduced motion is followed even when this is `false`.                                    |
| `class`            | `string`                         | —            | Classes on the root element, such as layout, radius, and background.                                                                                                        |
| `as`               | `AsTag \| Component`             | `"div"`      | Element or component to render. [`as-child`](https://reka-ui.com/docs/guides/composition) is not supported.                                                                 |

| Data Attribute     | Value                                                     |
| :----------------- | :-------------------------------------------------------- |
| `[data-paused]`    | Present when `duration` is `0`                            |
| `[data-animate]`   | Present unless `disableAnimation` is set                  |
| `[data-offscreen]` | Present while the beam is out of view, and its turn waits |
| `[data-reveal-on]` | `hover` or `press`, when set                              |

#### Slots

| Slot      | Description                                                                   |
| :-------- | :---------------------------------------------------------------------------- |
| `default` | Main content. The ring is drawn on top of it, and only the border area shows. |

#### Exported types

| Name                    | Shape                                                           | Description                                                                 |
| :---------------------- | :-------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| `RevealOn`              | `'always' \| 'hover' \| 'press'`                                | When the animated ring is visible (`reveal-on`).                            |
| `BorderBeamColorMode`   | `'comet' \| 'spectrum'`                                         | Gradient layout (`color-mode`).                                             |
| `BorderBeamColorValue`  | `string \| Color`                                               | CSS color string or a Reka UI `Color`.                                      |
| `BorderBeamColorStops`  | `BorderBeamColorValue \| BorderBeamColorValue[]`                | One stop, many stops, or `var(--token)` lists shared across light and dark. |
| `BorderBeamThemeColors` | `{ light?: BorderBeamColorStops; dark?: BorderBeamColorStops }` | Per-scheme palettes on `color`; omitted side reuses the other.              |
| `BorderBeamColor`       | `BorderBeamColorStops \| BorderBeamThemeColors`                 | Valid `color` prop values.                                                  |
| `BorderBeamProps`       | —                                                               | Root props; see **BorderBeam** table above.                                 |

#### Functions

| Function                  | Parameters                                                                                                   | Returns  | Description                                                                                                                       |
| :------------------------ | :----------------------------------------------------------------------------------------------------------- | :------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| `buildBorderBeamGradient` | `colors`: `BorderBeamColorStops`, `length`: `number`, `mode?`: `BorderBeamColorMode`, `lengthEnd?`: `number` | `string` | `conic-gradient(...)` string for an element inside `BorderBeam`. It follows the ring angle. Outside `BorderBeam`, it stays still. |

### Package exports

```typescript
import { BorderBeam, buildBorderBeamGradient } from "@/components/border-beam";

export type {
  BorderBeamColor,
  BorderBeamColorMode,
  BorderBeamColorStops,
  BorderBeamColorValue,
  BorderBeamProps,
  BorderBeamThemeColors,
  RevealOn,
} from "@/components/border-beam";
```

---
title: Tour
description: A guided tour that highlights elements and walks users through them.
new: true
component: true
links:
  Reka UI:
    Popover: https://reka-ui.com/docs/components/popover
    Primitive: https://reka-ui.com/docs/utilities/primitive
    useForwardProps: https://reka-ui.com/docs/utilities/use-forward-props
  shadcn-vue:
    Popover: https://www.shadcn-vue.com/docs/components/popover
    Button: https://www.shadcn-vue.com/docs/components/button
  Floating UI:
    Vue: https://floating-ui.com/docs/vue
  VueUse:
    useVModel: https://vueuse.org/core/useVModel/
    useElementBounding: https://vueuse.org/core/useElementBounding/
    useElementSize: https://vueuse.org/core/useElementSize/
    useMutationObserver: https://vueuse.org/core/useMutationObserver/
    useWindowSize: https://vueuse.org/core/useWindowSize/
    usePreferredReducedMotion: https://vueuse.org/core/usePreferredReducedMotion/
    refAutoReset: https://vueuse.org/shared/refAutoReset/
    unrefElement: https://vueuse.org/core/unrefElement/
    tryOnMounted: https://vueuse.org/shared/tryOnMounted/
    tryOnScopeDispose: https://vueuse.org/shared/tryOnScopeDispose/
    watchImmediate: https://vueuse.org/shared/watchImmediate/
    reactiveOmit: https://vueuse.org/shared/reactiveomit/
item: reka/tour
---

::component-preview
---

name: tour/basic
customize: true
---

::

`Tour` dims the page and highlights one element at a time. Each step shows a card that points at its element. Use it to show new users around your app, or to announce a new feature.

## Installation

::install-tabs{item="reka/tour"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Tour,
  TourArrow,
  TourClose,
  TourDescription,
  TourFooter,
  TourHeader,
  TourNext,
  TourPrev,
  TourSkip,
  TourSpotlight,
  TourSpotlightRing,
  TourStep,
  TourStepCounter,
  TourTitle,
} from "@/components/tour";
</script>

<template>
  <Tour>
    <TourSpotlight />
    <TourSpotlightRing />
    <TourStep>
      <TourArrow />
      <TourClose />
      <TourHeader>
        <TourTitle />
        <TourDescription />
      </TourHeader>
      <TourFooter>
        <TourStepCounter />
        <TourSkip />
        <TourPrev />
        <TourNext />
      </TourFooter>
    </TourStep>
  </Tour>
</template>
```

Add one `TourStep` for each step, in the order you want. `Tour` draws nothing itself. Put `TourSpotlight` and `TourSpotlightRing` before the steps.

## API Reference

::item-docs{name="reka/tour"}
::

### Tour

`Tour` keeps the state. It has no element, so it takes no `class`.

| Prop               | Type                                     | Default    | Description                                                    |
| :----------------- | :--------------------------------------- | :--------- | :------------------------------------------------------------- |
| `open`             | `boolean`                                | —          | Open state. Use with `v-model:open`.                           |
| `defaultOpen`      | `boolean`                                | `false`    | Open state at start.                                           |
| `value`            | `number`                                 | —          | Index of the current step. Use with `v-model:value`.           |
| `defaultValue`     | `number`                                 | `0`        | Index of the step at start. The tour goes back to it on close. |
| `modal`            | `boolean`                                | `true`     | Blocks the page and keeps focus in the step.                   |
| `dismissible`      | `boolean`                                | `true`     | A click outside the step closes the tour.                      |
| `spotlightPadding` | `number`                                 | `4`        | Space around the highlighted element, in px.                   |
| `autoScroll`       | `boolean`                                | `true`     | Scrolls the target into view when the step changes.            |
| `side`             | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Default side of a step.                                        |
| `sideOffset`       | `number`                                 | `16`       | Default distance from the target, in px.                       |
| `align`            | `"start" \| "center" \| "end"`           | `"center"` | Default alignment of a step.                                   |
| `alignOffset`      | `number`                                 | `0`        | Default offset along the alignment axis, in px.                |

| Emit                                                                     | Payload   | Description                                                      |
| :----------------------------------------------------------------------- | :-------- | :--------------------------------------------------------------- |
| `update:open`                                                            | `boolean` | The tour opened or closed.                                       |
| `update:value`                                                           | `number`  | The current step changed.                                        |
| `complete`                                                               | —         | The user pressed `TourNext` on the last step.                    |
| `skip`                                                                   | —         | The user pressed `TourSkip`.                                     |
| `escapeKeyDown`, `pointerDownOutside`, `focusOutside`, `interactOutside` | Event     | Events of the step. Call `preventDefault()` to stop the dismiss. |
| `openAutoFocus`, `closeAutoFocus`                                        | `Event`   | Focus moves into the step, or leaves it.                         |

| Slot      | Props                                                            |
| :-------- | :--------------------------------------------------------------- |
| `default` | `open: boolean`, `value: number` (current step), `total: number` |

The tour gives focus back to the element that had it before the tour opened.

### TourSpotlight

The dark layer over the page. It has a hole where the target is. It does not catch clicks. It takes the [Reka UI Primitive props](https://reka-ui.com/docs/utilities/primitive) `as` and `asChild`.

| Prop    | Type                    | Default  | Description                  |
| :------ | :---------------------- | :------- | :--------------------------- |
| `to`    | `string \| HTMLElement` | `"body"` | Where to teleport the layer. |
| `class` | `string`                | —        | Classes on the layer.        |

### TourSpotlightRing

A ring around the target. It glides from one target to the next. It takes the same props as `TourSpotlight`. It is not drawn for a centered step.

### TourStep

One step. It is a [shadcn-vue Popover](https://www.shadcn-vue.com/docs/components/popover) content that is anchored to the target, and it takes every [Reka UI Popover content](https://reka-ui.com/docs/components/popover#content) prop, such as `collisionPadding`, `sticky` and `hideWhenDetached`.

| Prop          | Type                                         | Default              | Description                                                        |
| :------------ | :------------------------------------------- | :------------------- | :----------------------------------------------------------------- |
| `target`      | `string \| HTMLElement \| Component \| null` | —                    | A CSS selector, or an element. Leave it out to center the step.    |
| `required`    | `boolean`                                    | `false`              | The step cannot be skipped or dismissed. Only `TourNext` moves on. |
| `side`        | `"top" \| "right" \| "bottom" \| "left"`     | `Tour` `side`        | Side of the target.                                                |
| `sideOffset`  | `number`                                     | `Tour` `sideOffset`  | Distance from the target, in px.                                   |
| `align`       | `"start" \| "center" \| "end"`               | `Tour` `align`       | Alignment on the target.                                           |
| `alignOffset` | `number`                                     | `Tour` `alignOffset` | Offset along the alignment axis, in px.                            |
| `class`       | `string`                                     | —                    | Classes on the step.                                               |

| Emit    | Payload | Description                       |
| :------ | :------ | :-------------------------------- |
| `enter` | —       | The step became the current step. |
| `leave` | —       | The step is no longer current.    |

The tour finds a selector again when the page changes, so a target that renders late still works. If nothing matches, the step is centered.

Steps run in the order they appear in the template. Use `v-for` with a `key` to build them from data.

### TourArrow

A small triangle that points at the target. It takes the [Reka UI Popover arrow](https://reka-ui.com/docs/components/popover#arrow) props, `width` (`12`) and `height` (`6`). A centered step has no arrow.

### TourClose

A [shadcn-vue Button](https://www.shadcn-vue.com/docs/components/button) with a cross. It closes the tour, and it is disabled on a `required` step. The `default` slot replaces the icon.

### TourHeader, TourTitle and TourDescription

Plain parts for the text of a step. `TourTitle` is an `h2` and `TourDescription` is a `p`. The step uses them as its accessible name and description.

### TourFooter

A row for the counter and the buttons. It takes `as`, `asChild` and `class`.

### TourStepCounter

Shows the number of the current step.

| Prop     | Type                                         | Default        | Description             |
| :------- | :------------------------------------------- | :------------- | :---------------------- |
| `format` | `(current: number, total: number) => string` | `"1 / 3"` form | Builds the text.        |
| `class`  | `string`                                     | —              | Classes on the counter. |

The `default` slot gets `current` and `total`.

### TourPrev, TourNext and TourSkip

[shadcn-vue Buttons](https://www.shadcn-vue.com/docs/components/button). `variant` and `size` follow the `Button` props.

| Part       | Default `variant` | What it does                                                                               |
| :--------- | :---------------- | :----------------------------------------------------------------------------------------- |
| `TourPrev` | `"outline"`       | Goes back one step. Disabled on the first step.                                            |
| `TourNext` | `"default"`       | Goes on one step. On the last step it emits `complete` and closes. The slot gets `isLast`. |
| `TourSkip` | `"ghost"`         | Emits `skip` and closes. Disabled on a `required` step.                                    |

Each has a default label (`Back`, `Next` or `Done`, `Skip`). Use the `default` slot to change it.

### useTour

Call it in a component inside `Tour`, to build your own controls.

| Returns             | Type                      | Description                               |
| :------------------ | :------------------------ | :---------------------------------------- |
| `open`              | `Ref<boolean>`            | Open state.                               |
| `value`             | `ComputedRef<number>`     | Index of the current step.                |
| `total`             | `ComputedRef<number>`     | Number of steps.                          |
| `isFirst`, `isLast` | `ComputedRef<boolean>`    | Where the tour is.                        |
| `next`, `prev`      | `() => void`              | Move one step.                            |
| `goTo`              | `(index: number) => void` | Go to a step.                             |
| `close`, `skip`     | `() => void`              | Close the tour. `skip` also emits `skip`. |

#### Exported types

| Name                     | Shape | Description                                 |
| :----------------------- | :---- | :------------------------------------------ |
| `TourProps`              | —     | Props of `Tour`.                            |
| `TourEmits`              | —     | Events of `Tour`.                           |
| `TourStepProps`          | —     | Props of `TourStep`.                        |
| `TourStepEmits`          | —     | Events of `TourStep`.                       |
| `TourTarget`             | —     | What `target` accepts.                      |
| `TourSpotlightProps`     | —     | Props of `TourSpotlight`.                   |
| `TourSpotlightRingProps` | —     | Props of `TourSpotlightRing`.               |
| `TourArrowProps`         | —     | Props of `TourArrow`.                       |
| `TourButtonProps`        | —     | Props of the three buttons and `TourClose`. |
| `TourStepCounterProps`   | —     | Props of `TourStepCounter`.                 |
| `TourPartProps`          | —     | Props of the plain parts.                   |

### Package exports

```typescript
import {
  Tour,
  TourArrow,
  TourClose,
  TourDescription,
  TourFooter,
  TourHeader,
  TourNext,
  TourPrev,
  TourSkip,
  TourSpotlight,
  TourSpotlightRing,
  TourStep,
  TourStepCounter,
  TourTitle,
  useTour,
} from "@/components/tour";

export type {
  TourArrowProps,
  TourButtonProps,
  TourEmits,
  TourPartProps,
  TourProps,
  TourSpotlightProps,
  TourSpotlightRingProps,
  TourStepCounterProps,
  TourStepEmits,
  TourStepProps,
  TourTarget,
} from "@/components/tour";
```

## Examples

### Controlled

Bind `v-model:open` and `v-model:value` to start the tour at any step.

::component-preview
---

name: tour/controlled
align: center
customize: true
---

::

### Centered steps

A step with no `target` opens in the middle of the screen. Use it for a welcome or a last step.

::component-preview
---

name: tour/centered
align: center
customize: true
---

::

### Placement

Set `side`, `align` and `sideOffset` on a step. The card flips to the other side if there is no room.

::component-preview
---

name: tour/placement
align: center
customize: true
---

::

### Required step

Add `required` to a step the user must see. Skip, close, `Escape` and a click outside do nothing there.

::component-preview
---

name: tour/required
align: center
customize: true
---

::

### Custom spotlight

Style the layer and the ring with `class`. Change `spotlightPadding` for more room.

::component-preview
---

name: tour/spotlight
align: center
customize: true
---

::

### Without a modal

Set `modal` to `false` to keep the page active. Add `dismissible` set to `false` so a click on the page does not close the tour.

::component-preview
---

name: tour/non-modal
align: center
customize: true
---

::

### Scroll

The page scrolls to a target that is out of view. It jumps instead of gliding if the user turned off motion.

::component-preview
---

name: tour/scroll
align: center
customize: true
---

::

### Progress

The default slot of `Tour` gives `value` and `total`. Use them with a `Progress` bar or a `Badge`.

::component-preview
---

name: tour/progress
align: center
customize: true
---

::

### Keyboard

Bind `v-model:value` and use `onKeyStroke` to start and move the tour with keys.

::component-preview
---

name: tour/keyboard
align: center
customize: true
---

::

### Events

Listen to `complete` and `skip` on `Tour`, and to `enter` and `leave` on each step.

::component-preview
---

name: tour/events
align: center
customize: true
---

::

### Show once

Save a flag with `useStorage` in `complete` and `skip`, so each user sees the tour one time.

::component-preview
---

name: tour/remember
align: center
customize: true
---

::

## Accessibility

Each step is a dialog. It is named by `TourTitle` and described by `TourDescription`. In a modal tour, focus stays inside the step and moves back when the tour closes. The spotlight is hidden from screen readers. Motion stops if the user turns it off.

| Key                | Action                                       |
| :----------------- | :------------------------------------------- |
| `Tab`, `Shift+Tab` | Moves between the controls of the step.      |
| `Enter`, `Space`   | Runs the focused button.                     |
| `Escape`           | Closes the tour. A required step ignores it. |

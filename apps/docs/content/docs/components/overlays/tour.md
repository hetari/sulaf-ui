---
title: Tour
description: A guided tour that highlights elements and walks users through them.
new: true
component: true
links:
  Floating UI:
    Vue: https://floating-ui.com/docs/vue
  Reka UI:
    FocusScope: https://reka-ui.com/docs/utilities/focus-scope
    DismissableLayer: https://reka-ui.com/docs/utilities/dismissable-layer
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/tour
---

::component-preview
---

name: tour/basic
customize: true
replay: true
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

### Tour

`Tour` keeps the state. It has no element, so it takes no `class`.

| Prop               | Type                                     | Default                     | Description                                                       |
| :----------------- | :--------------------------------------- | :-------------------------- | :---------------------------------------------------------------- |
| `open`             | `boolean`                                | —                           | Open state. Use with `v-model:open`.                              |
| `defaultOpen`      | `boolean`                                | `false`                     | Open state at start.                                              |
| `value`            | `number`                                 | —                           | Index of the current step. Use with `v-model:value`.              |
| `defaultValue`     | `number`                                 | `0`                         | Index of the step at start. The tour goes back to it on close.    |
| `modal`            | `boolean`                                | `true`                      | Blocks the page and keeps focus in the step.                      |
| `dismissible`      | `boolean`                                | `true`                      | A click outside the step closes the tour.                         |
| `spotlightPadding` | `number`                                 | `4`                         | Space around the highlighted element, in px.                      |
| `autoScroll`       | `boolean`                                | `true`                      | Scrolls the target into view when the step changes.               |
| `side`             | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"`                  | Default side of a step.                                           |
| `sideOffset`       | `number`                                 | `16`                        | Default distance from the target, in px.                          |
| `align`            | `"start" \| "center" \| "end"`           | `"center"`                  | Default alignment of a step.                                      |
| `alignOffset`      | `number`                                 | `0`                         | Default shift along the target, in px.                            |
| `scrollBehavior`   | `ScrollBehavior`                         | —                           | How the page scrolls. Smooth by default, instant with motion off. |
| `scrollOffset`     | `{ top?, bottom?, left?, right? }`       | `{ top: 100, bottom: 100 }` | Room to keep around the target when the page scrolls.             |
| `disableAnimation` | `boolean`                                | `false`                     | Turns all animation off. Reduced motion is always followed.       |

The layer, the ring and the step fade in and out. The highlight and the step glide from one target to the next. With reduced motion, only the fades stay: nothing moves or scales, and the page scrolls at once.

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

### TourSpotlight

The dark layer over the page. It has a hole where the target is. A click on the layer is a click outside the step. It lets clicks through when `modal` is `false`. It takes `as` and `asChild`.

| Prop    | Type                    | Default  | Description                  |
| :------ | :---------------------- | :------- | :--------------------------- |
| `to`    | `string \| HTMLElement` | `"body"` | Where to teleport the layer. |
| `class` | `string`                | —        | Classes on the layer.        |

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

### TourSpotlightRing

A ring around the target. It takes the same props as `TourSpotlight`. It is not drawn for a centered step.

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

### TourStep

Built on [Floating UI](https://floating-ui.com/docs/vue), with Reka UI `FocusScope` and `DismissableLayer`.

One step. It is anchored to the target and teleported to `body`.

| Prop                | Type                                         | Default              | Description                                                        |
| :------------------ | :------------------------------------------- | :------------------- | :----------------------------------------------------------------- |
| `target`            | `string \| HTMLElement \| Component \| null` | —                    | A CSS selector, or an element. Leave it out to center the step.    |
| `required`          | `boolean`                                    | `false`              | The step cannot be skipped or dismissed. Only `TourNext` moves on. |
| `side`              | `"top" \| "right" \| "bottom" \| "left"`     | `Tour` `side`        | Side of the target.                                                |
| `sideOffset`        | `number`                                     | `Tour` `sideOffset`  | Distance from the target, in px.                                   |
| `align`             | `"start" \| "center" \| "end"`               | `Tour` `align`       | Alignment on the target.                                           |
| `alignOffset`       | `number`                                     | `Tour` `alignOffset` | Shift along the target, in px.                                     |
| `collisionBoundary` | `Element \| null \| (Element \| null)[]`     | —                    | Elements that the step stays inside.                               |
| `collisionPadding`  | `number \| Partial<Record<Side, number>>`    | `0`                  | Space to keep from the edge of the boundary, in px.                |
| `arrowPadding`      | `number`                                     | `0`                  | Space between the arrow and the corner of the step, in px.         |
| `sticky`            | `"partial" \| "always"`                      | `"partial"`          | `always` keeps the step on the target when it is shifted.          |
| `hideWhenDetached`  | `boolean`                                    | `false`              | Hides the step when the target is out of view.                     |
| `avoidCollisions`   | `boolean`                                    | `true`               | Moves and flips the step so it stays in view.                      |
| `to`                | `string \| HTMLElement`                      | `"body"`             | Where to teleport the step.                                        |
| `class`             | `string`                                     | —                    | Classes on the step.                                               |

| Emit    | Payload | Description                       |
| :------ | :------ | :-------------------------------- |
| `enter` | —       | The step became the current step. |
| `leave` | —       | The step is no longer current.    |

A selector is looked up again when the page changes, so a target that renders late still works. If nothing matches, the step is centered. Steps run in the order of the template.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-align]` | `"start" \| "center" \| "end"`           |

### TourArrow

A small triangle that points at the target. It takes `width` (`10`) and `height` (`5`). A centered step has no arrow.

### TourClose

A cross button. It closes the tour, and it is disabled on a `required` step. The `default` slot replaces the icon.

### TourHeader, TourTitle and TourDescription

Plain parts for the text of a step. `TourTitle` is an `h2` and `TourDescription` is a `p`. The step uses them as its accessible name and description.

### TourFooter

A row for the counter and the buttons. It takes `as`, `asChild` and `class`.

### TourStepCounter

Shows the number of the current step, such as `1 / 3`. The `default` slot gets `current` and `total`, to write your own text.

### TourPrev, TourNext and TourSkip

`variant` and `size` follow the [Button](https://www.shadcn-vue.com/docs/components/button) props.

| Part       | Default `variant` | What it does                                                                               |
| :--------- | :---------------- | :----------------------------------------------------------------------------------------- |
| `TourPrev` | `"outline"`       | Goes back one step. Disabled on the first step.                                            |
| `TourNext` | `"default"`       | Goes on one step. On the last step it emits `complete` and closes. The slot gets `isLast`. |
| `TourSkip` | `"outline"`       | Emits `skip` and closes. Disabled on a `required` step.                                    |

Each has a default label (`Previous`, `Next` or `Finish`, `Skip`) and an icon. Use the `default` slot to change it.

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

| Name                     | Shape | Description                                     |
| :----------------------- | :---- | :---------------------------------------------- |
| `TourProps`              | —     | Props of `Tour`.                                |
| `TourEmits`              | —     | Events of `Tour`.                               |
| `TourStepProps`          | —     | Props of `TourStep`.                            |
| `TourStepEmits`          | —     | Events of `TourStep`.                           |
| `TourTarget`             | —     | What `target` accepts.                          |
| `TourSpotlightProps`     | —     | Props of `TourSpotlight`.                       |
| `TourSpotlightRingProps` | —     | Props of `TourSpotlightRing`.                   |
| `TourArrowProps`         | —     | Props of `TourArrow`.                           |
| `TourButtonProps`        | —     | Props of the three buttons and `TourClose`.     |
| `TourPartProps`          | —     | Props of the plain parts and `TourStepCounter`. |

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
replay: true
---

::

### Centered steps

A step with no `target` opens in the middle of the screen. Use it for a welcome or a last step.

::component-preview
---

name: tour/centered
align: center
customize: true
replay: true
---

::

### Placement

Set `side`, `align` and `sideOffset` on a step. The card flips to the other side if there is no room.

::component-preview
---

name: tour/placement
align: center
customize: true
replay: true
---

::

### Required step

Add `required` to a step the user must see. Skip, close, `Escape` and a click outside do nothing there.

::component-preview
---

name: tour/required
align: center
customize: true
replay: true
---

::

### Custom spotlight

Style the layer and the ring with `class`.

::component-preview
---

name: tour/spotlight
align: center
customize: true
replay: true
---

::

### Without a modal

Set `modal` to `false` to keep the page active. Also set `dismissible` to `false`, so a click on the page does not close the tour.

::component-preview
---

name: tour/non-modal
align: center
customize: true
replay: true
---

::

### Scroll

The page scrolls to a target that is out of view. Set `scrollBehavior` and `scrollOffset` to change how.

::component-preview
---

name: tour/scroll
align: center
customize: true
replay: true
---

::

### Progress

The `default` slot of `Tour` gives `value` and `total`. Use them with a `Progress` bar. Use the slot of `TourStepCounter` for your own text.

::component-preview
---

name: tour/progress
align: center
customize: true
replay: true
---

::

### Events

Listen to `complete` and `skip` on `Tour`, and to `enter` and `leave` on each step.

::component-preview
---

name: tour/events
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the layer, the ring and the step appear at once, and the highlight and the page jump to the next target.

::component-preview
---

name: tour/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

Each step follows the [Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

`TourTitle` names it and `TourDescription` describes it. In a modal tour, focus stays in the step. When the tour closes, focus returns to where it was. The spotlight is hidden from screen readers.

### Keyboard Interactions

| Key                | Description                                  |
| :----------------- | :------------------------------------------- |
| `Tab`, `Shift+Tab` | Moves between the controls of the step.      |
| `Enter`, `Space`   | Runs the focused button.                     |
| `Escape`           | Closes the tour. A required step ignores it. |

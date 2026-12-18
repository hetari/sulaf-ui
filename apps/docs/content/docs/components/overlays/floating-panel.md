---
title: Floating Panel
description: A window over the page that you can drag, resize, minimize and maximize.
new: true
component: true
links:
  Reka UI:
    Dialog: https://reka-ui.com/docs/components/dialog
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
item: reka/floating-panel
---

::component-preview
---

name: floating-panel/basic
align: center
customize: true
replay: true
---

::

`FloatingPanel` opens a window over your app, and the page behind it stays usable. Use it for tools that stay open while the user works, such as an inspector, notes or a chat. With [`persist`](#floatingpaneloutlet), it also stays open across pages.

## Installation

::install-tabs{item="reka/floating-panel"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelMaximize,
  FloatingPanelMinimize,
  FloatingPanelOutlet,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from "@/components/floating-panel";
</script>

<template>
  <FloatingPanel>
    <FloatingPanelTrigger />
    <FloatingPanelContent>
      <FloatingPanelHeader>
        <FloatingPanelTitle />
        <FloatingPanelMinimize />
        <FloatingPanelMaximize />
        <FloatingPanelClose />
      </FloatingPanelHeader>
      <FloatingPanelBody />
    </FloatingPanelContent>
  </FloatingPanel>

  <!-- Once in the app root, for panels with `persist`. -->
  <FloatingPanelOutlet />
</template>
```

## API Reference

### FloatingPanel

It takes `open`, `defaultOpen` and `unmountOnHide` from Reka `DialogRoot`. The default slot gets `open` and `close()`.

| Prop               | Type                 | Default                       | Description                                                                        |
| :----------------- | :------------------- | :---------------------------- | :--------------------------------------------------------------------------------- |
| `open`             | `boolean`            | —                             | Shows the panel. Use `v-model:open`.                                               |
| `defaultOpen`      | `boolean`            | `false`                       | Opens the panel at start.                                                          |
| `persist`          | `string`             | —                             | A unique key that keeps the panel [across pages](#floatingpaneloutlet). Read once. |
| `position`         | `FloatingPanelPoint` | —                             | Distance from the top left of the viewport, in px. Use `v-model:position`.         |
| `defaultPosition`  | `FloatingPanelPoint` | center                        | Start position.                                                                    |
| `size`             | `FloatingPanelSize`  | —                             | Width and height, in px. Use `v-model:size`.                                       |
| `defaultSize`      | `FloatingPanelSize`  | `{ width: 400, height: 300 }` | Start size.                                                                        |
| `stage`            | `FloatingPanelStage` | —                             | Normal, minimized or maximized. Use `v-model:stage`.                               |
| `defaultStage`     | `FloatingPanelStage` | `"default"`                   | Start stage.                                                                       |
| `minSize`          | `FloatingPanelSize`  | `{ width: 240, height: 160 }` | Smallest size.                                                                     |
| `maxSize`          | `FloatingPanelSize`  | viewport                      | Largest size.                                                                      |
| `draggable`        | `boolean`            | `true`                        | Lets the header move the panel.                                                    |
| `resizable`        | `boolean`            | `true`                        | Shows the resize handles, and lets a double click on the header maximize.          |
| `allowOverflow`    | `boolean`            | `false`                       | Lets part of the panel leave the viewport.                                         |
| `closeOnEscape`    | `boolean`            | `true`                        | Closes on `Escape` while focus is in the panel.                                    |
| `disableAnimation` | `boolean`            | `false`                       | Turns all animation off. Reduced motion is followed even when `false`.             |

| Event             | Payload              |
| :---------------- | :------------------- |
| `update:open`     | `boolean`            |
| `update:position` | `FloatingPanelPoint` |
| `update:size`     | `FloatingPanelSize`  |
| `update:stage`    | `FloatingPanelStage` |

### FloatingPanelTrigger

The button that opens and closes the panel. It takes every prop of Reka `DialogTrigger`.

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

### FloatingPanelContent

The window. It takes every prop and event of Reka `DialogContent`, plus `to` and `disablePortal`.

| Data Attribute    | Value                                       |
| :---------------- | :------------------------------------------ |
| `[data-state]`    | `"open" \| "closed"`                        |
| `[data-stage]`    | `"default" \| "minimized" \| "maximized"`   |
| `[data-dragging]` | Present while you drag or resize the panel. |

### FloatingPanelHeader

The drag handle. A double click maximizes or restores the panel. It takes `as` and `asChild`.

### FloatingPanelTitle

The name of the panel. Always add one. It takes every prop of Reka `DialogTitle`.

### FloatingPanelBody

The content, in a [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area). It stays mounted when the panel is minimized.

### FloatingPanelMinimize, FloatingPanelMaximize, FloatingPanelClose

A [Button](https://www.shadcn-vue.com/docs/components/button) each. All three take `variant` and `size`. The default slot replaces the icon. In `FloatingPanelMinimize` and `FloatingPanelMaximize`, it gets `stage`.

### FloatingPanelOutlet

Renders the panels that have `persist`. Mount it once in your app root, inside any provider that the panel content needs. Without it, the panel renders where you write it, does not persist, and warns in development.

```vue
<!-- app.vue -->
<template>
  <ConfigProvider>
    <RouterView />
    <FloatingPanelOutlet />
  </ConfigProvider>
</template>
```

A kept panel stays on screen across pages until it is closed or the app reloads. Its position, size and stage stay too. When you return to its page, your `v-model` values get the kept values.

Know these limits:

- Give each panel a different `persist` key. If two share one, the last one mounted wins.
- The state is in memory only. A reload clears it.
- The content renders in the outlet, so `provide` from the page does not reach it.
- After the page unmounts, its watchers and timers stop, and it gets no events, `v-model` updates included.
- Then `close()` from the root slot does nothing. Use `FloatingPanelClose`.
- When you return, the new page supplies the content. State held in the page starts again. State held in components inside the panel stays.

### useFloatingPanel

Call it in a part inside `FloatingPanel`. It returns `stage`, `setStage()`, `rect` and `dragging`.

#### Exported types

| Name                 | Shape                                                      | Description                  |
| :------------------- | :--------------------------------------------------------- | :--------------------------- |
| `FloatingPanelPoint` | `{ x: number; y: number }`                                 | A position.                  |
| `FloatingPanelSize`  | `{ width: number; height: number }`                        | A size.                      |
| `FloatingPanelRect`  | `FloatingPanelPoint & FloatingPanelSize`                   | Position and size.           |
| `FloatingPanelStage` | `"default" \| "minimized" \| "maximized"`                  | Window state.                |
| `FloatingPanelState` | `{ open?; position?; size?; stage? }`                      | The values with a `v-model`. |
| `FloatingPanelEdge`  | `"n" \| "e" \| "s" \| "w" \| "ne" \| "se" \| "sw" \| "nw"` | Side of a resize handle.     |

### Package exports

```typescript
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelMaximize,
  FloatingPanelMinimize,
  FloatingPanelOutlet,
  FloatingPanelTitle,
  FloatingPanelTrigger,
  useFloatingPanel,
} from "@/components/floating-panel";

export type {
  FloatingPanelBodyProps,
  FloatingPanelButtonProps,
  FloatingPanelCloseProps,
  FloatingPanelContentProps,
  FloatingPanelContext,
  FloatingPanelEdge,
  FloatingPanelEmits,
  FloatingPanelHeaderProps,
  FloatingPanelPoint,
  FloatingPanelProps,
  FloatingPanelRect,
  FloatingPanelSize,
  FloatingPanelStage,
  FloatingPanelState,
  FloatingPanelTitleProps,
  FloatingPanelTriggerProps,
} from "@/components/floating-panel";
```

## Examples

### Controlled

Bind `v-model` to open the panel from your own button, and to save where the user puts it.

::component-preview
---

name: floating-panel/controlled
align: center
customize: true
---

::

### Across pages

Open the panel, type in it, then open another docs page. This needs [`FloatingPanelOutlet`](#floatingpaneloutlet).

::component-preview
---

name: floating-panel/persist
align: center
customize: true
---

::

### No animation

With `disableAnimation`, the panel opens, closes and changes stage at once.

::component-preview
---

name: floating-panel/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

The panel is a non-modal [dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), so focus can leave it. Opening it moves focus inside. Closing it returns focus to the trigger, if the trigger is still on the page.

| Key                  | Action                                                |
| :------------------- | :---------------------------------------------------- |
| `Enter`, `Space`     | Opens or closes the panel from the trigger.           |
| `Tab`                | Moves through the panel and on to the page.           |
| Arrow keys           | On the header, move the panel. On the corner, resize. |
| `Shift` + arrow keys | Move or resize in bigger steps.                       |
| `Escape`             | Closes the panel.                                     |

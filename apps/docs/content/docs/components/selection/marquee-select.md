---
title: Marquee Select
description: Drag a box over files, photos or rows to select them.
new: true
component: true
item: reka/marquee-select
links:
  Reka UI:
    Listbox: https://reka-ui.com/docs/components/listbox
  shadcn-vue:
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
---

::component-preview
---

name: marquee-select/basic
align: center
customize: true
replay: true
---

::

`MarqueeSelect` draws a box as you drag from empty space, and selects the items under it. Use it when people pick many files or photos at once. For a short list where clicks are enough, use [Listbox](/docs/components/selection/listbox).

## Installation

::install-tabs{item="reka/marquee-select"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  MarqueeSelect,
  MarqueeSelectContent,
  MarqueeSelectItem,
} from "@/components/marquee-select";
</script>

<template>
  <MarqueeSelect>
    <MarqueeSelectContent>
      <MarqueeSelectItem value="a" />
    </MarqueeSelectContent>
  </MarqueeSelect>
</template>
```

## API Reference

::api-reference{item="reka/marquee-select"}
::

## Examples

### List

Rows fill the width, so give the list side padding. A drag starts there. The list scrolls when the pointer is near its top or bottom edge.

::component-preview
---

name: marquee-select/list
align: center
customize: true
replay: true
---

::

### With an action bar

[Action Bar](/docs/components/actions/action-bar) holds the actions for the selection. Delete happens at once, and the message offers Undo.

::component-preview
---

name: marquee-select/action-bar
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the box appears without a fade.

::component-preview
---

name: marquee-select/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

Follows the [Listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/). The keyboard does everything that the box does. A screen reader hears the count after the selection settles.

### Keyboard Interactions

| Key                               | Description                                                                                            |
| :-------------------------------- | :----------------------------------------------------------------------------------------------------- |
| `ArrowDown` / `ArrowUp`           | Moves to the next or previous item. With `orientation="horizontal"`, use `ArrowRight` and `ArrowLeft`. |
| `Home` / `End`                    | Moves to the first or last item.                                                                       |
| `Shift` + arrow                   | Extends the range from the last item you selected with a click or `Space`.                             |
| `Space` / `Enter`                 | Selects only the focused item.                                                                         |
| `Ctrl` + `Space`, `Cmd` + `Space` | Adds or removes the focused item.                                                                      |
| `Shift` + `Space`                 | Selects a range up to the focused item.                                                                |
| `Shift` + `Home` / `End`          | Extends the range to the first or last item.                                                           |
| `Ctrl` + `A`, `Cmd` + `A`         | Selects all items.                                                                                     |
| Type a character                  | Moves to the next item that starts with what you type.                                                 |
| `Escape`                          | Cancels a drag. With no drag, clears the selection.                                                    |

## Notes

### Drag

- A drag starts on empty space only. A press on an item, a button, a link or a field does not start one. Add `data-marquee-ignore` to keep it off other elements.
- Hold `Shift` to add to the selection. Hold `Ctrl` or `Cmd` to flip what the box covers.
- A click on empty space clears the selection.
- A one-finger drag on a touch screen scrolls the page. Tap an item to add or remove it.
- The box selects rendered items only, so it does not work with a virtualized list.
- With `max`, a box or a click cannot go over the limit. The selection does not change, and `invalid` fires.
- Use strings or numbers as values. Objects work only when they are the same references.

Built on top of [Viselect](https://github.com/simonwep/viselect), which draws the box and scrolls the list.

### MarqueeSelectContent

Built on top of [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area).

### MarqueeSelectItem

| Data Attribute       | Value                      |
| :------------------- | :------------------------- |
| `[data-state]`       | `"checked" \| "unchecked"` |
| `[data-highlighted]` | Present when highlighted   |
| `[data-disabled]`    | Present when disabled      |

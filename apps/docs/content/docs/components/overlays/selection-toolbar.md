---
title: Selection Toolbar
description: A floating toolbar that appears on text selection with formatting and utility actions.
new: true
component: true
links:
  Reka UI:
    Popover: https://reka-ui.com/docs/components/popover
    Toolbar: https://reka-ui.com/docs/components/toolbar
  shadcn-vue:
    Popover: https://www.shadcn-vue.com/docs/components/popover
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/selection-toolbar
---

::component-preview
---

name: selection-toolbar/basic
align: center
customize: true
replay: true
---

::

`SelectionToolbar` shows a floating toolbar next to the text the user selects. Use it for formatting, copy and other actions on a selection.

## Installation

::install-tabs{item="reka/selection-toolbar"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  SelectionToolbar,
  SelectionToolbarItem,
  SelectionToolbarSeparator,
} from "@/components/selection-toolbar";
</script>

<template>
  <SelectionToolbar>
    <SelectionToolbarItem />
    <SelectionToolbarSeparator />
  </SelectionToolbar>
</template>
```

## API Reference

::api-reference{item="reka/selection-toolbar"}
::

## Notes

### SelectionToolbar

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes every prop of Reka `PopoverContent`, except `reference`.

The default slot gives `selectedText`.

The toolbar sets the CSS variables `--reka-popover-content-available-width`, `--reka-popover-content-available-height`, `--reka-popover-trigger-width` and `--reka-popover-trigger-height`. The last two give the size of the selection.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-align]` | `"start" \| "center" \| "end"`           |

### SelectionToolbarItem

A [Button](https://www.shadcn-vue.com/docs/components/button) that is one stop of the toolbar. Name every icon-only item with `aria-label`.

| Data Attribute       | Value                    |
| :------------------- | :----------------------- |
| `[data-orientation]` | `"horizontal"`           |
| `[data-disabled]`    | Present when `disabled`. |

### SelectionToolbarSeparator

A vertical line between groups of items.

| Data Attribute       | Value          |
| :------------------- | :------------- |
| `[data-orientation]` | `"horizontal"` |

### useSelectionToolbar

Call it in a part inside `SelectionToolbar`. It returns `selectedText`, `open` and `copied` as refs, and `refresh()`. Call `refresh()` after an action changes the text, so the toolbar moves with it. `SelectionToolbarItem` does this for you.

## Examples

### Container

Pass an element to `container`. Text outside it does not open the toolbar. Items with a `command` also format plain text.

::component-preview
---

name: selection-toolbar/container
align: center
customize: true
replay: true
---

::

### Selection info

Listen to `selection-change` to show the word and character count.

::component-preview
---

name: selection-toolbar/selection-info
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the toolbar opens and closes without a fade, zoom or slide.

::component-preview
---

name: selection-toolbar/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

The toolbar is one tab stop. Press `Alt+F10` to move focus from the selection to the toolbar.

| Key                       | Action                                                                        |
| :------------------------ | :---------------------------------------------------------------------------- |
| `Alt+F10`                 | Moves focus to the toolbar.                                                   |
| `ArrowRight`, `ArrowLeft` | Moves to the next or previous item. The keys swap in right-to-left text.      |
| `Home`, `End`             | Moves to the first or last item.                                              |
| `Enter`, `Space`          | Runs the item.                                                                |
| `Escape`                  | Closes the toolbar. After `Alt+F10` the selection stays. Otherwise it clears. |

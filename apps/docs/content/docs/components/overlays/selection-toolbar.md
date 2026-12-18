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

### SelectionToolbar

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover).

It takes every prop of Reka `PopoverContent`, except `reference`. Common ones are listed here.

| Prop               | Type                                     | Default     | Description                                                                |
| :----------------- | :--------------------------------------- | :---------- | :------------------------------------------------------------------------- |
| `open`             | `boolean`                                | —           | Shows the toolbar. Use `v-model:open`. Without it, the selection decides.  |
| `container`        | `HTMLElement \| Component \| null`       | —           | Only text inside it opens the toolbar. Leave it out to watch the document. |
| `focusShortcut`    | `string \| false`                        | `"Alt+F10"` | Keys that move focus to the toolbar, such as `"Control+Shift+F8"`.         |
| `side`             | `"top" \| "right" \| "bottom" \| "left"` | `"top"`     | Side of the selection.                                                     |
| `sideOffset`       | `number`                                 | `8`         | Gap to the selection, in pixels.                                           |
| `align`            | `"start" \| "center" \| "end"`           | `"center"`  | Alignment to the selection.                                                |
| `avoidCollisions`  | `boolean`                                | `true`      | Moves the toolbar to stay in view.                                         |
| `hideWhenDetached` | `boolean`                                | `false`     | Hides the toolbar when the selection scrolls out of view.                  |
| `loop`             | `boolean`                                | `true`      | Wraps arrow key focus from the last item to the first.                     |
| `dir`              | `"ltr" \| "rtl"`                         | —           | Reading direction. Reka `ConfigProvider` sets the default.                 |
| `disableAnimation` | `boolean`                                | `false`     | Turns all animation off. Reduced motion is followed even when `false`.     |

| Event             | Payload   | Description                                                 |
| :---------------- | :-------- | :---------------------------------------------------------- |
| `update:open`     | `boolean` | The toolbar opened or closed.                               |
| `selectionChange` | `string`  | The trimmed selected text. Empty when the selection clears. |

The default slot gives `selectedText`.

The toolbar sets the CSS variables `--reka-popover-content-available-width`, `--reka-popover-content-available-height`, `--reka-popover-trigger-width` and `--reka-popover-trigger-height`. The last two give the size of the selection.

| Data Attribute | Value                                    |
| :------------- | :--------------------------------------- |
| `[data-state]` | `"open" \| "closed"`                     |
| `[data-side]`  | `"top" \| "right" \| "bottom" \| "left"` |
| `[data-align]` | `"start" \| "center" \| "end"`           |

### SelectionToolbarItem

A [Button](https://www.shadcn-vue.com/docs/components/button) that is one stop of the toolbar. Name every icon-only item with `aria-label`.

| Prop       | Type               | Default     | Description                                                                                                                                                                                                                                                                                                           |
| :--------- | :----------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`  | `Button` `variant` | `"ghost"`   | Style of the button.                                                                                                                                                                                                                                                                                                  |
| `size`     | `Button` `size`    | `"icon-sm"` | Size of the button.                                                                                                                                                                                                                                                                                                   |
| `command`  | `SelectionCommand` | —           | Runs a built-in action on the selection. In an editable area it uses the browser editing commands. In plain text it wraps the selection in `<strong>`, `<em>`, `<u>`, `<s>` or `<a>`, and a second click removes it. `link` asks for a URL. `copy` shows a check mark when the copy worked, and tells screen readers. |
| `disabled` | `boolean`          | `false`     | Skips the item in keyboard movement.                                                                                                                                                                                                                                                                                  |

| Event    | Payload                | Description                                                  |
| :------- | :--------------------- | :----------------------------------------------------------- |
| `select` | `string`, `MouseEvent` | The user ran the item. The first value is the selected text. |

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

#### Exported types

| Name                             | Shape                                                                      | Description                           |
| :------------------------------- | :------------------------------------------------------------------------- | :------------------------------------ |
| `SelectionCommand`               | `"bold" \| "italic" \| "underline" \| "strikethrough" \| "link" \| "copy"` | Values of `command`.                  |
| `SelectionToolbarProps`          | —                                                                          | Props of `SelectionToolbar`.          |
| `SelectionToolbarEmits`          | —                                                                          | Events of `SelectionToolbar`.         |
| `SelectionToolbarItemProps`      | —                                                                          | Props of `SelectionToolbarItem`.      |
| `SelectionToolbarItemEmits`      | —                                                                          | Events of `SelectionToolbarItem`.     |
| `SelectionToolbarSeparatorProps` | —                                                                          | Props of `SelectionToolbarSeparator`. |

### Package exports

```typescript
import {
  SelectionToolbar,
  SelectionToolbarItem,
  SelectionToolbarSeparator,
  useSelectionToolbar,
} from "@/components/selection-toolbar";

export type {
  SelectionCommand,
  SelectionToolbarEmits,
  SelectionToolbarItemEmits,
  SelectionToolbarItemProps,
  SelectionToolbarProps,
  SelectionToolbarSeparatorProps,
} from "@/components/selection-toolbar";
```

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

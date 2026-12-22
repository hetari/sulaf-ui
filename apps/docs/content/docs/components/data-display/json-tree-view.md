---
title: JSON Tree View
description: Shows JSON and other JavaScript values, such as maps and sets, as a tree that opens level by level.
new: true
component: true
links:
  Reka UI:
    Tree: https://reka-ui.com/docs/components/tree
item: reka/json-tree-view
---

::component-preview
---

name: json-tree-view/basic
align: center
customize: true
replay: true
---

::

Use `JsonTreeView` when a value is too long to read as a raw dump, such as an API response or a state object. Each row is a key and a short preview of its value. It is built on [Tree View](/docs/components/data-display/tree-view), so the arrow keys work the same way.

## Installation

::install-tabs{item="reka/json-tree-view"}
::callout{type="tip" title="Global CSS"}
The CLI installs the Tree View too. It **adds three text colors to your global stylesheet**: `info-foreground`, `success-foreground` and `warning-foreground`.
::
::

## Layout

Import the component and give it a value.

```vue
<script setup lang="ts">
import { JsonTreeView } from "@/components/json-tree-view";
</script>

<template>
  <JsonTreeView :data="response" />
</template>
```

## API Reference

::api-reference{item="reka/json-tree-view"}
::

| Data attribute                   | Description                                      |
| :------------------------------- | :----------------------------------------------- |
| `data-type`                      | On a value: `string`, `number`, `map` and so on. |
| `data-slot="json-tree-view-key"` | On the key of a row.                             |

## Examples

### JavaScript values

Maps, sets, errors, regular expressions and functions open like objects do. Dates and typed arrays do not open. The entries of a map or set are under `[[Entries]]`.

::component-preview
---

name: json-tree-view/values
align: center
customize: true
replay: true
---

::

### Custom values

The `value` slot replaces a piece of a value. Stop the `click` and `keydown` events of a link or button, so that it does not open or close the row.

::component-preview
---

name: json-tree-view/links
align: center
customize: true
replay: true
---

::

### No animation

`disableAnimation` turns off the motion of the rows.

::component-preview
---

name: json-tree-view/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

It follows the [WAI-ARIA tree view pattern](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/). Give the tree an `aria-label`: the default is `JSON`. The text of each value says its type, so color is not the only sign. A row with focus shows its whole text.

| Key                                   | Description                                                   |
| :------------------------------------ | :------------------------------------------------------------ |
| `ArrowDown` / `ArrowUp`               | Moves focus to the next or previous row.                      |
| `ArrowRight`                          | Opens a closed row. On an open row, moves to its first child. |
| `ArrowLeft`                           | Closes an open row. On other rows, moves to the parent.       |
| `Home` / `End`, `PageUp` / `PageDown` | Moves to the first or last visible row.                       |
| `Enter` / `Space`                     | Opens or closes the row. With `selectable`, selects it.       |
| `Shift` + `ArrowDown` / `ArrowUp`     | With `multiple`, moves and toggles the next row.              |
| `Ctrl` / `Cmd` + `A`                  | With `multiple`, selects all rows, or clears them all.        |
| Type a character                      | Moves to the next row that starts with it.                    |
| `*`                                   | Opens all rows at the level of the focused row.               |
| `Tab`                                 | Moves to a link or button that the `value` slot adds.         |

## Notes

### JsonTreeView

- The open rows are set once, when the tree mounts. If `data` loads later, the root stays closed. Add `v-if` so that the tree mounts after the data arrives, or change its `key` then.
- To apply a new `defaultExpandedDepth`, change the `key` of the tree.
- The default `dir` is `ltr` because code reads from left to right, also on a right-to-left page.

---
title: Tree View
description: Nested folders and hierarchical data with expand, collapse, and selection.
new: true
component: true
links:
  Reka UI:
    Tree: https://reka-ui.com/docs/components/tree
    Scroll Area: https://reka-ui.com/docs/components/scroll-area
  shadcn-vue:
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
item: reka/tree-view
---

::component-preview
---

name: tree-view/basic
align: center
customize: true
replay: true
---

::

`TreeView` shows data that has levels, such as folders and files. Open a row to see its children, and select one row or many. For a flat list of options, use [Listbox](/docs/components/selection/listbox).

## Installation

::install-tabs{item="reka/tree-view"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { TreeView, TreeViewItem, TreeViewVirtualizer } from "@/components/tree-view";
</script>

<template>
  <TreeView v-slot="{ flattenItems }">
    <TreeViewItem v-for="item in flattenItems" :key="item._id" v-bind="item.bind" />
  </TreeView>

  <!-- For thousands of rows -->
  <TreeView>
    <TreeViewVirtualizer v-slot="{ item }">
      <TreeViewItem v-bind="item.bind" />
    </TreeViewVirtualizer>
  </TreeView>
</template>
```

## API Reference

::api-reference{item="reka/tree-view"}
::

## Examples

### Multiple

Set `multiple` to select more than one row. With `propagateSelect` and `bubbleSelect`, a folder and its files stay in step.

::component-preview
---

name: tree-view/multiple
align: center
customize: true
replay: true
---

::

### Controlled

Use `v-model` for the selection and `v-model:expanded` for the open folders.

::component-preview
---

name: tree-view/controlled
align: center
customize: true
replay: true
---

::

### Files only

Call `preventDefault()` in `select` to stop the selection of a row. Here, a folder only opens and closes. Read the item from `event.detail.value`, because one row can send `select` for a row that is not on screen. With `selectionBehavior="replace"`, `Shift + Arrow` does not send `select`.

::component-preview
---

name: tree-view/files-only
align: center
customize: true
replay: true
---

::

### Virtualized

With `TreeViewVirtualizer`, a tree of 5,000 files renders only the rows near the visible area.

::component-preview
---

name: tree-view/virtualized
align: center
customize: true
---

::

### No animation

With `disableAnimation`, rows and arrows change at once.

::component-preview
---

name: tree-view/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

`TreeView` follows the [WAI-ARIA Tree View pattern](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/). Give the tree an `aria-label` that says what it shows. The default is `Tree`.

| Key                                       | Description                                                                                                         |
| :---------------------------------------- | :------------------------------------------------------------------------------------------------------------------ |
| `ArrowDown` / `ArrowUp`                   | Moves focus to the next or previous row.                                                                            |
| `ArrowRight`                              | Opens a closed row. On an open row, moves to its first child.                                                       |
| `ArrowLeft`                               | Closes an open row. On other rows, moves to the parent.                                                             |
| `Home` / `End`, `PageUp` / `PageDown`     | Moves to the first or last visible row.                                                                             |
| `Enter` / `Space`                         | Selects the focused row, or clears it. With `selectionBehavior="replace"`, it stays selected.                       |
| Type a character                          | Moves to the next row that starts with it.                                                                          |
| `*`                                       | Opens the rows that share a parent with the focused row.                                                            |
| `Shift + ArrowDown` / `ArrowUp`           | With `multiple`, moves focus and selects or clears that row. With `selectionBehavior="replace"`, extends the range. |
| `Shift` + `Space`                         | With `multiple`, selects the rows from the last selected one to this one.                                           |
| `Ctrl` / `Cmd` + `Shift` + `Home` / `End` | With `multiple`, selects the rows from this one to the first or last, and moves there.                              |
| `Ctrl` / `Cmd` + `A`                      | With `multiple`, selects all rows, or clears them when all are selected.                                            |

`Ctrl + A` skips a disabled row only while that row is rendered. It can select a disabled row in a closed folder, or far outside the visible part of a virtual list.

When focus enters the tree, it goes to the selected row. A partly selected folder has `aria-checked="mixed"`.

With `dir="rtl"`, `ArrowLeft` and `ArrowRight` swap.

## Notes

### TreeView

A [Tree](https://reka-ui.com/docs/components/tree) inside a [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area), which is at most 20rem high. `class` goes on the scroll area. Other attributes, such as `aria-label`, go on the tree.

Rows move when a folder opens or closes. When more than 30 rows change at once, they change with no motion.

### TreeViewItem

One row. It shows an arrow when the item has children. With `multiple`, it shows a mark when it is selected or partly selected. With `asChild`, it adds no arrow and no mark.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-indent]`   | The level, from `1`   |
| `[data-expanded]` | Present when expanded |
| `[data-selected]` | Present when selected |
| `[data-disabled]` | Present when disabled |

Set the `--tree-view-indent` CSS variable to change the indent of each level. The default is `1.25rem`. In a narrow tree, deep levels stop indenting, so that each row keeps `8rem` for its content.

### TreeViewVirtualizer

A [Tree Virtualizer](https://reka-ui.com/docs/components/tree#virtualized-tree) in its own scroll area, at most 19rem high. Pass `textContent`, or typing a character does not find a row. Virtual rows do not animate.

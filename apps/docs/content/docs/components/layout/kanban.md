---
title: Kanban
description: A drag and drop board that moves cards between columns and reorders the columns.
new: true
component: true
links:
  dnd-kit:
    DragDropProvider: https://dndkit.com/vue/components/drag-drop-provider
    DragOverlay: https://dndkit.com/vue/components/drag-overlay
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/kanban
---

::component-preview
---

name: kanban/basic
align: center
customize: true
replay: true
---

::

`Kanban` sorts cards into columns, such as tasks by status. You can move a card inside its column or to another column. You can move a column by its handle. It is built on [dnd-kit](https://dndkit.com/vue/quickstart).

## Installation

::install-tabs{item="reka/kanban"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Kanban,
  KanbanBoard,
  KanbanColumn,
  KanbanColumnHandle,
  KanbanItem,
  KanbanItemHandle,
  KanbanOverlay,
} from "@/components/kanban";
</script>

<template>
  <Kanban>
    <KanbanBoard>
      <KanbanColumn>
        <KanbanColumnHandle />
        <KanbanItem>
          <KanbanItemHandle />
        </KanbanItem>
      </KanbanColumn>
    </KanbanBoard>
    <KanbanOverlay />
  </Kanban>
</template>
```

## API Reference

::api-reference{item="reka/kanban"}
::

## Examples

### Card handle

Add `KanbanItemHandle` when a card holds links, buttons, or text to select. Each handle here has its own `aria-label`.

::component-preview
---

name: kanban/handle
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, cards and columns move to their new places at once.

::component-preview
---

name: kanban/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

The WAI-ARIA Authoring Practices have no drag and drop [pattern](https://www.w3.org/WAI/ARIA/apg/patterns/). `Kanban` uses the dnd-kit keyboard sensor, and it tells screen readers where a card or column lands.

| Key                        | Description                                                           |
| :------------------------- | :-------------------------------------------------------------------- |
| `Space` / `Enter`          | Picks up the focused card or column. Press again to drop it.          |
| `Tab`                      | Drops what you picked up.                                             |
| `ArrowUp` / `ArrowDown`    | Moves a card up or down. Moves a column when the columns are stacked. |
| `ArrowLeft` / `ArrowRight` | Moves a card or column to the column beside it.                       |
| `Escape`                   | Cancels the move and returns it to its place.                         |

## Notes

### Kanban

The root. It has no element of its own. Bind the columns with `v-model`. The key order is the column order, so do not use numbers as column ids. Column ids and item ids must all differ.

A card updates the model as soon as it moves over a new place. A column updates it when you drop it. `Escape` restores the model from before the drag.

It emits the dnd-kit events `beforeDragStart`, `dragStart`, `dragMove`, `dragOver`, `dragEnd` and `collision`. The default slot gives `columns`.

### KanbanBoard

Lays out the columns in a row.

### KanbanColumn

One column. It holds the cards, and you can drop a card in it when it is empty.

The default slot gives `isDragging`.

| Data Attribute    | Value                                           |
| :---------------- | :---------------------------------------------- |
| `[data-dragging]` | Present when the column is dragged.             |
| `[data-disabled]` | Present when `disabled`.                        |
| `[data-over]`     | Present when the column holds the dragged card. |

### KanbanColumnHandle

A button that drags the column. Without it, the column does not move. Its label is `Drag to move the column`. Pass an `aria-label` with the column name, so each handle has a different name.

| Data Attribute    | Value                                |
| :---------------- | :----------------------------------- |
| `[data-dragging]` | Present when its column is dragged.  |
| `[data-disabled]` | Present when the handle is disabled. |

### KanbanItem

One card. Put it inside `KanbanColumn`, and use the same id as `key` and `value`.

Without a `KanbanItemHandle`, you drag the whole card, and screen readers read the card as one button. The default slot gives `isDragging`.

| Data Attribute    | Value                             |
| :---------------- | :-------------------------------- |
| `[data-dragging]` | Present when the card is dragged. |
| `[data-disabled]` | Present when `disabled`.          |

### KanbanItemHandle

A button that drags the card. Its label is `Drag to move the card`. Pass an `aria-label` with the card name, so each handle has a different name.

| Data Attribute    | Value                                |
| :---------------- | :----------------------------------- |
| `[data-dragging]` | Present when its card is dragged.    |
| `[data-disabled]` | Present when the handle is disabled. |

### KanbanOverlay

Shows a copy of the card or column while you drag it. Put it inside `Kanban`, once. Without it, the card or column itself moves. The default slot gives the `value` and the `type` of what is dragged. Render plain elements in it, not `KanbanItem` or `KanbanColumn`.

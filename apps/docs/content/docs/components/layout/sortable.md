---
title: Sortable
description: A drag and drop list that reorders items with the pointer or the keyboard.
new: true
component: true
links:
  dnd-kit:
    DragDropProvider: https://dndkit.com/vue/components/drag-drop-provider
    DragOverlay: https://dndkit.com/vue/components/drag-overlay
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
item: reka/sortable
---

::component-preview
---

name: sortable/basic
align: center
customize: true
replay: true
---

::

`Sortable` lets people reorder a list with the pointer or the keyboard. It is built on [dnd-kit](https://dndkit.com/vue/quickstart). Bind the list with `v-model`, and the list updates when an item is dropped.

## Installation

::install-tabs{item="reka/sortable"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Sortable,
  SortableContent,
  SortableItem,
  SortableItemHandle,
  SortableOverlay,
} from "@/components/sortable";
</script>

<template>
  <Sortable>
    <SortableContent>
      <SortableItem>
        <SortableItemHandle />
      </SortableItem>
    </SortableContent>
    <SortableOverlay />
  </Sortable>
</template>
```

## API Reference

### Sortable

The root. It holds the list and has no element of its own. Bind the items with `v-model`.

| Prop               | Type                                    | Default      | Description                                                                    |
| :----------------- | :-------------------------------------- | :----------- | :----------------------------------------------------------------------------- |
| `modelValue`       | `T[]`                                   | `[]`         | The items. Use `v-model`.                                                      |
| `orientation`      | `"vertical" \| "horizontal" \| "mixed"` | `"vertical"` | Direction of the list. It locks the axis and sets the key hints.               |
| `getItemValue`     | `(item: T) => string \| number`         | —            | Returns the id of an item. Required when the items are objects.                |
| `getItemLabel`     | `(item: T) => string`                   | —            | Returns the name that screen readers say. Defaults to the id.                  |
| `modifiers`        | `Modifier[]`                            | —            | Replaces the axis lock. See the dnd-kit modifiers.                             |
| `plugins`          | `Plugin[] \| (defaults) => Plugin[]`    | —            | Replaces the plugins, including the screen reader text.                        |
| `sensors`          | `Sensor[] \| (defaults) => Sensor[]`    | —            | Pointer and keyboard sensors by default.                                       |
| `manager`          | `DragDropManager`                       | —            | Your own dnd-kit manager.                                                      |
| `disableAnimation` | `boolean`                               | `false`      | Turns all animation off. Reduced motion is followed even when this is `false`. |

It emits the dnd-kit events `beforeDragStart`, `dragStart`, `dragMove`, `dragOver`, `dragEnd` and `collision`. The `v-model` updates on `dragEnd`. The default slot gives `items`.

### SortableContent

Wraps the items. The dragged item stays inside it.

| Prop      | Type                 | Default | Description                     |
| :-------- | :------------------- | :------ | :------------------------------ |
| `as`      | `AsTag \| Component` | `"div"` | Element or component to render. |
| `asChild` | `boolean`            | `false` | Merges the part into its child. |

| Data Attribute       | Value                                   |
| :------------------- | :-------------------------------------- |
| `[data-orientation]` | `"vertical" \| "horizontal" \| "mixed"` |

### SortableItem

One item. Give it a `value` that matches the id of the item, and use the same id as `key`.

| Prop       | Type                 | Default | Description                     |
| :--------- | :------------------- | :------ | :------------------------------ |
| `value`    | `string \| number`   | —       | The id of the item.             |
| `disabled` | `boolean`            | `false` | Blocks dragging and dropping.   |
| `as`       | `AsTag \| Component` | `"div"` | Element or component to render. |
| `asChild`  | `boolean`            | `false` | Merges the part into its child. |

Without a `SortableItemHandle`, people drag the whole item. The default slot gives `isDragging`.

| Data Attribute    | Value                             |
| :---------------- | :-------------------------------- |
| `[data-dragging]` | Present when the item is dragged. |
| `[data-disabled]` | Present when `disabled`.          |

### SortableItemHandle

A button that starts the drag. Put it inside `SortableItem`. It has the label `Drag to reorder`. Pass `aria-label` to change it.

| Prop       | Type                 | Default                | Description                      |
| :--------- | :------------------- | :--------------------- | :------------------------------- |
| `disabled` | `boolean`            | `disabled` of the item | Blocks dragging from the handle. |
| `as`       | `AsTag \| Component` | `"button"`             | Element or component to render.  |
| `asChild`  | `boolean`            | `false`                | Merges the part into its child.  |

| Data Attribute    | Value                                |
| :---------------- | :----------------------------------- |
| `[data-dragging]` | Present when its item is dragged.    |
| `[data-disabled]` | Present when the handle is disabled. |

### SortableOverlay

Shows a copy of the item under the pointer while people drag. Put it inside `Sortable`, once. We recommend it for every list. The default slot gives the `value` of the dragged item. Without it, the item itself moves.

| Prop            | Type                    | Default | Description                                      |
| :-------------- | :---------------------- | :------ | :----------------------------------------------- |
| `tag`           | `string`                | `"div"` | Element of the overlay.                          |
| `disabled`      | `boolean`               | `false` | Turns the overlay off.                           |
| `dropAnimation` | `DropAnimation \| null` | —       | Changes the drop animation. `null` turns it off. |

#### Exported types

| Name                      | Shape                                   | Description                    |
| :------------------------ | :-------------------------------------- | :----------------------------- |
| `SortableProps`           | —                                       | Props of `Sortable`.           |
| `SortableContentProps`    | —                                       | Props of `SortableContent`.    |
| `SortableItemProps`       | —                                       | Props of `SortableItem`.       |
| `SortableItemHandleProps` | —                                       | Props of `SortableItemHandle`. |
| `SortableOverlayProps`    | —                                       | Props of `SortableOverlay`.    |
| `SortableOrientation`     | `"vertical" \| "horizontal" \| "mixed"` | Values of `orientation`.       |
| `UniqueIdentifier`        | `string \| number`                      | The id of an item.             |

### Package exports

```typescript
import {
  Sortable,
  SortableContent,
  SortableItem,
  SortableItemHandle,
  SortableOverlay,
} from "@/components/sortable";

export type {
  SortableContentProps,
  SortableItemHandleProps,
  SortableItemProps,
  SortableOrientation,
  SortableOverlayProps,
  SortableProps,
  UniqueIdentifier,
} from "@/components/sortable";
```

## Accessibility

### Keyboard Interactions

The WAI-ARIA Authoring Practices have no drag and drop pattern. `Sortable` uses the dnd-kit keyboard sensor, and it tells screen readers how to move an item and where it lands. With a `SortableItemHandle`, focus goes to the handle. Without one, focus goes to the item.

| Key                        | Description                                         |
| :------------------------- | :-------------------------------------------------- |
| `Space` / `Enter`          | Picks up the focused item. Press again to drop it.  |
| `ArrowUp` / `ArrowDown`    | Moves the picked up item in a vertical list.        |
| `ArrowLeft` / `ArrowRight` | Moves the picked up item in a horizontal list.      |
| `Escape`                   | Cancels the move and returns the item to its place. |

## Examples

### Overlay

`SortableOverlay` shows a copy of the item while people drag, and the item stays in the list as a faded placeholder. All examples on this page use it. This list holds plain strings, so `getItemValue` is not needed.

::component-preview
---

name: sortable/overlay
align: center
customize: true
replay: true
---

::

### Horizontal

Set `orientation` to `horizontal` for a row of items.

::component-preview
---

name: sortable/horizontal
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, items move to their new places at once, with no lift, slide or fade.

::component-preview
---

name: sortable/no-animation
align: center
customize: true
replay: true
---

::

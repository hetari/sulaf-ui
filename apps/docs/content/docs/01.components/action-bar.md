---
title: Action Bar
description: A floating bar at the top or bottom of the viewport with actions for the selected items.
new: true
component: true
links:
  Reka UI:
    Toolbar: https://reka-ui.com/docs/components/toolbar
    Presence: https://reka-ui.com/docs/utilities/presence
    Primitive: https://reka-ui.com/docs/utilities/primitive
    useForwardProps: https://reka-ui.com/docs/utilities/use-forward-props
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
  VueUse:
    useVModel: https://vueuse.org/core/useVModel/
    useEventListener: https://vueuse.org/core/useEventListener/
    useMounted: https://vueuse.org/core/useMounted/
    unrefElement: https://vueuse.org/core/unrefElement/
    reactiveOmit: https://vueuse.org/shared/reactiveomit/
item: reka/action-bar
---

::component-preview
---

name: action-bar/basic
align: center
customize: true
---

::

`ActionBar` shows a floating bar with actions for the items the user selects. Use it for lists, tables and files, or for unsaved changes. It is built on Reka UI `Toolbar`, and follows the Dice UI Action Bar.

## Installation

::install-tabs{item="reka/action-bar"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  ActionBar,
  ActionBarClose,
  ActionBarGroup,
  ActionBarItem,
  ActionBarSelection,
  ActionBarSeparator,
} from "@/components/action-bar";
</script>

<template>
  <ActionBar>
    <ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarClose />
    </ActionBarSelection>
    <ActionBarSeparator />
    <ActionBarGroup>
      <ActionBarItem />
    </ActionBarGroup>
  </ActionBar>
</template>
```

## API Reference

### ActionBar

| Prop            | Type                           | Default        | Description                                                |
| :-------------- | :----------------------------- | :------------- | :--------------------------------------------------------- |
| `open`          | `boolean`                      | —              | Shows the bar. Use `v-model:open`.                         |
| `defaultOpen`   | `boolean`                      | `false`        | Open state at start, without `v-model:open`.               |
| `side`          | `"top" \| "bottom"`            | `"bottom"`     | Edge of the viewport.                                      |
| `align`         | `"start" \| "center" \| "end"` | `"center"`     | Position along that edge.                                  |
| `sideOffset`    | `number`                       | `16`           | Gap to the edge, in pixels.                                |
| `alignOffset`   | `number`                       | `0`            | Gap from the start or end. Not used with `center`.         |
| `orientation`   | `"horizontal" \| "vertical"`   | `"horizontal"` | Direction of the items and arrow keys.                     |
| `loop`          | `boolean`                      | `true`         | Wraps arrow key focus from the last item to the first.     |
| `dir`           | `"ltr" \| "rtl"`               | —              | Reading direction. Reka `ConfigProvider` sets the default. |
| `to`            | `string \| HTMLElement`        | `"body"`       | Where the bar is moved in the page.                        |
| `disablePortal` | `boolean`                      | `false`        | Renders the bar where you write it.                        |
| `as`, `asChild` | `string`, `boolean`            | `"div"`        | Changes the element.                                       |

| Event           | Payload         | Description                                   |
| :-------------- | :-------------- | :-------------------------------------------- |
| `update:open`   | `boolean`       | The bar asks to open or close.                |
| `escapeKeyDown` | `KeyboardEvent` | Call `preventDefault()` to keep the bar open. |

### ActionBarSelection

Shows what is selected. Screen readers announce changes to its text.

### ActionBarGroup

Groups related items.

### ActionBarItem

A `Button` that you move to with the arrow keys. It closes the bar after it runs.

| Prop       | Type               | Default       | Description                          |
| :--------- | :----------------- | :------------ | :----------------------------------- |
| `variant`  | `Button` `variant` | `"secondary"` | Style of the button.                 |
| `size`     | `Button` `size`    | `"sm"`        | Size of the button.                  |
| `disabled` | `boolean`          | `false`       | Skips the item in keyboard movement. |

| Event    | Payload      | Description                                                  |
| :------- | :----------- | :----------------------------------------------------------- |
| `select` | `MouseEvent` | The user ran the item. Call `preventDefault()` to stay open. |

### ActionBarClose

A `Button` that closes the bar. It shows an X icon and is named "Close". It takes `variant` and `size`.

### ActionBarSeparator

A line between parts. It turns with `orientation`.

### useActionBar

Call it in a part inside `ActionBar`. It returns `orientation` as a ref, and `close()`.

#### Exported types

| Name                      | Shape                          | Description                    |
| :------------------------ | :----------------------------- | :----------------------------- |
| `ActionBarAlign`          | `"start" \| "center" \| "end"` | Value of `align`.              |
| `ActionBarCloseProps`     | —                              | Props of `ActionBarClose`.     |
| `ActionBarContext`        | `{ orientation, close }`       | Result of `useActionBar`.      |
| `ActionBarEmits`          | —                              | Events of `ActionBar`.         |
| `ActionBarGroupProps`     | —                              | Props of `ActionBarGroup`.     |
| `ActionBarItemEmits`      | —                              | Events of `ActionBarItem`.     |
| `ActionBarItemProps`      | —                              | Props of `ActionBarItem`.      |
| `ActionBarProps`          | —                              | Props of `ActionBar`.          |
| `ActionBarSelectionProps` | —                              | Props of `ActionBarSelection`. |
| `ActionBarSeparatorProps` | —                              | Props of `ActionBarSeparator`. |
| `ActionBarSide`           | `"top" \| "bottom"`            | Value of `side`.               |

### Package exports

```typescript
import {
  ActionBar,
  ActionBarClose,
  ActionBarGroup,
  ActionBarItem,
  ActionBarSelection,
  ActionBarSeparator,
  useActionBar,
} from "@/components/action-bar";

export type {
  ActionBarAlign,
  ActionBarCloseProps,
  ActionBarContext,
  ActionBarEmits,
  ActionBarGroupProps,
  ActionBarItemEmits,
  ActionBarItemProps,
  ActionBarProps,
  ActionBarSelectionProps,
  ActionBarSeparatorProps,
  ActionBarSide,
} from "@/components/action-bar";
```

## Examples

### Table

Select rows in a table. The bar copies or exports the selected rows.

::component-preview
---

name: action-bar/data-table
align: center
customize: true
---

::

### Position

Use `side` and `align` to choose where the bar sits.

::component-preview
---

name: action-bar/position
align: center
customize: true
---

::

### Vertical

Set `orientation="vertical"` to stack the items. Arrow up and down move between them.

::component-preview
---

name: action-bar/vertical
align: center
customize: true
---

::

### Menus

Use an item as a `DropdownMenuTrigger`. Prevent `select`, so the bar stays open.

::component-preview
---

name: action-bar/menu
align: center
customize: true
---

::

### Keyboard shortcuts

A `keydown` handler on the list and the bar adds select all and delete keys.

::component-preview
---

name: action-bar/shortcuts
align: center
customize: true
---

::

### Loading

Prevent `select` to keep the bar open while the work runs.

::component-preview
---

name: action-bar/loading
align: center
customize: true
---

::

### Confirm

Ask with an `AlertDialog` before you delete.

::component-preview
---

name: action-bar/confirm
align: center
customize: true
---

::

### Unsaved changes

The bar does not need a selection. Here it shows when a form changes.

::component-preview
---

name: action-bar/unsaved
align: center
customize: true
---

::

### Icons only

Give each icon-only item an `aria-label` and a tooltip.

::component-preview
---

name: action-bar/tooltips
align: center
customize: true
---

::

### Inside a container

Use `disable-portal` and `class="absolute"` to keep the bar inside an element.

::component-preview
---

name: action-bar/container
align: center
customize: true
---

::

## Accessibility

The bar has `role="toolbar"`. The items are one tab stop, and the close button is another.

| Key                       | Action                                                                   |
| :------------------------ | :----------------------------------------------------------------------- |
| `Tab`                     | Moves to the items, then to the close button.                            |
| `ArrowRight`, `ArrowLeft` | Moves to the next or previous item. The keys swap in right-to-left text. |
| `ArrowDown`, `ArrowUp`    | The same, in a vertical bar.                                             |
| `Home`, `End`             | Moves to the first or last item.                                         |
| `Enter`, `Space`          | Runs the item.                                                           |
| `Escape`                  | Closes the bar. An open menu or dialog closes first.                     |

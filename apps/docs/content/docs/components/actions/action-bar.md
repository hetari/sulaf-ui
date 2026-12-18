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
    ConfigProvider: https://reka-ui.com/docs/utilities/config-provider
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/action-bar
---

::component-preview
---

name: action-bar/basic
align: center
customize: true
replay: true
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

The bar stays hidden until it is open. Bind `open` to your selection, and clear the selection on `update:open`:

```vue
<ActionBar :open="selected.length > 0" @update:open="selected = []">
```

| Prop               | Type                             | Default        | Description                                                            |
| :----------------- | :------------------------------- | :------------- | :--------------------------------------------------------------------- |
| `open`             | `boolean`                        | —              | Shows the bar. Use `v-model:open`.                                     |
| `side`             | `"top" \| "bottom"`              | `"bottom"`     | Edge of the viewport.                                                  |
| `align`            | `"start" \| "center" \| "end"`   | `"center"`     | Position along that edge.                                              |
| `sideOffset`       | `number`                         | `16`           | Gap to the edge, in pixels.                                            |
| `alignOffset`      | `number`                         | `16`           | Gap from the start or end. Not used with `center`.                     |
| `orientation`      | `"horizontal" \| "vertical"`     | `"horizontal"` | Direction of the items and arrow keys.                                 |
| `loop`             | `boolean`                        | `true`         | Wraps arrow key focus from the last item to the first.                 |
| `dir`              | `"ltr" \| "rtl"`                 | —              | Reading direction. Reka `ConfigProvider` sets the default.             |
| `to`               | `string \| HTMLElement`          | `"body"`       | Portal target. Else `ConfigProvider` `teleportTo` sets it.             |
| `disablePortal`    | `boolean`                        | `false`        | Renders the bar where you write it.                                    |
| `disableAnimation` | `boolean`                        | `false`        | Turns all animation off. Reduced motion is followed even when `false`. |
| `as`, `asChild`    | `string \| Component`, `boolean` | `"div"`        | Changes the element.                                                   |

| Event           | Payload         | Description                                       |
| :-------------- | :-------------- | :------------------------------------------------ |
| `update:open`   | `boolean`       | An item, the close button, or `Escape` closed it. |
| `escapeKeyDown` | `KeyboardEvent` | Call `preventDefault()` to keep the bar open.     |

The toolbar is named "Actions". Set `aria-label` to change the name.

| Data Attribute       | Value                          |
| :------------------- | :----------------------------- |
| `[data-state]`       | `"open" \| "closed"`           |
| `[data-side]`        | `"top" \| "bottom"`            |
| `[data-align]`       | `"start" \| "center" \| "end"` |
| `[data-orientation]` | `"horizontal" \| "vertical"`   |

### ActionBarSelection

Shows what is selected. Screen readers announce its text when it shows and when it changes. It stays a row in a vertical bar. `as` and `asChild` change the element.

### ActionBarGroup

Groups related items. `as` and `asChild` change the element.

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |

### ActionBarItem

A [Button](https://www.shadcn-vue.com/docs/components/button) that you move to with the arrow keys. It closes the bar after it runs.

| Prop            | Type                             | Default       | Description                          |
| :-------------- | :------------------------------- | :------------ | :----------------------------------- |
| `variant`       | `Button` `variant`               | `"secondary"` | Style of the button.                 |
| `size`          | `Button` `size`                  | `"sm"`        | Size of the button.                  |
| `disabled`      | `boolean`                        | `false`       | Skips the item in keyboard movement. |
| `as`, `asChild` | `string \| Component`, `boolean` | `"button"`    | Changes the element.                 |

| Event    | Payload      | Description                                                  |
| :------- | :----------- | :----------------------------------------------------------- |
| `select` | `MouseEvent` | The user ran the item. Call `preventDefault()` to stay open. |

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |
| `[data-disabled]`    | Present when `disabled`.     |

### ActionBarClose

A [Button](https://www.shadcn-vue.com/docs/components/button) that closes the bar. It shows an X icon and is named "Close". Use the slot to change the icon.

| Prop            | Type                             | Default     | Description           |
| :-------------- | :------------------------------- | :---------- | :-------------------- |
| `variant`       | `Button` `variant`               | `"ghost"`   | Style of the button.  |
| `size`          | `Button` `size`                  | `"icon-xs"` | Size of the button.   |
| `disabled`      | `boolean`                        | `false`     | Turns the button off. |
| `as`, `asChild` | `string \| Component`, `boolean` | `"button"`  | Changes the element.  |

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |
| `[data-disabled]`    | Present when `disabled`.     |

### ActionBarSeparator

A line between parts. It turns with `orientation`. Inside `ActionBarSelection`, it stays upright.

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |

### useActionBar

Call it in a component inside `ActionBar`. It returns `orientation` as a ref, and `close()`.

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
replay: true
---

::

### Position

Change `side` and `align` in **Customize** to move the bar.

::component-preview
---

name: action-bar/position
align: center
customize: true
replay: true
---

::

### Vertical

Set `orientation="vertical"` to stack the items. Arrow up and down move between them.

::component-preview
---

name: action-bar/vertical
align: center
customize: true
replay: true
---

::

### Loading

Prevent `select` to keep the bar open while the work runs. Use `aria-disabled`, not `disabled`, so the button keeps focus.

::component-preview
---

name: action-bar/loading
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the bar shows and closes at once, with no fade or slide.

::component-preview
---

name: action-bar/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

The action bar follows the [WAI-ARIA Toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) for keyboard navigation. The bar is one tab stop, and it sits at the end of the page. Arrow keys work only while focus is in the bar. In right-to-left text, the left and right keys swap.

| Key           | Description                                                            |
| :------------ | :--------------------------------------------------------------------- |
| `Tab`         | Moves focus into the bar, then to the next focusable element after it. |
| `Shift + Tab` | Moves focus to the previous focusable element.                         |
| `Escape`      | Closes the bar and emits `update:open` with `false`.                   |
| `ArrowLeft`   | Moves focus to the previous button (horizontal orientation).           |
| `ArrowUp`     | Moves focus to the previous button (vertical orientation).             |
| `ArrowRight`  | Moves focus to the next button (horizontal orientation).               |
| `ArrowDown`   | Moves focus to the next button (vertical orientation).                 |
| `Home`        | Moves focus to the first button.                                       |
| `End`         | Moves focus to the last button.                                        |
| `Enter`       | Runs the focused button.                                               |
| `Space`       | Runs the focused button.                                               |

If the bar closes while it has focus, focus goes back to where it was before. If the action removed that element, or a menu or dialog has focus, the bar does not move focus.

The bar is fixed to the viewport and can cover content at that edge. Add padding to the page or the list.

---
title: Listbox
description: A keyboard-navigable list of options with single or multiple selection.
new: true
component: true
links:
  Reka UI:
    Listbox: https://reka-ui.com/docs/components/listbox
  shadcn-vue:
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
item: reka/listbox
---

::component-preview
---

name: listbox/basic
align: center
customize: true
replay: true
---

::

`Listbox` is a list of options that you move through with the keyboard. Use it when the options are always visible, such as a list of channels. For a popup, use `Select` or `Autocomplete`.

## Installation

::install-tabs{item="reka/listbox"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Listbox,
  ListboxContent,
  ListboxFilter,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
} from "@/components/listbox";
</script>

<template>
  <Listbox>
    <ListboxFilter />
    <ListboxContent>
      <ListboxGroup>
        <ListboxGroupLabel />
        <ListboxItem />
      </ListboxGroup>
    </ListboxContent>
  </Listbox>
</template>
```

## API Reference

::api-reference{item="reka/listbox"}
::

## Notes

### Listbox

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### ListboxFilter

An input above the items. It does not filter for you: bind it with `v-model` and filter your own list.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### ListboxContent

Built on top of [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area).

Holds the items. It scrolls when the list is taller than 18rem.

The list is named "Options". Set `aria-label` or `aria-labelledby` to say what it holds.

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"vertical" \| "horizontal"` |

### ListboxGroup, ListboxGroupLabel

Group related items under a label.

### ListboxItem

The item shows a check mark when it is selected.

| Data Attribute       | Value                      |
| :------------------- | :------------------------- |
| `[data-state]`       | `"checked" \| "unchecked"` |
| `[data-highlighted]` | Present when highlighted   |
| `[data-disabled]`    | Present when disabled      |

## Accessibility

### Keyboard Interactions

`Listbox` follows the [WAI-ARIA Listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).

| Key                             | Description                                       |
| :------------------------------ | :------------------------------------------------ |
| `ArrowDown` / `ArrowUp`         | Moves the highlight to the next or previous item. |
| `Home` / `End`                  | Moves the highlight to the first or last item.    |
| `Space` / `Enter`               | Selects the highlighted item.                     |
| `Shift + ArrowDown` / `ArrowUp` | Extends the selection with `multiple`.            |
| `Ctrl + A`                      | Selects all items with `multiple`.                |

## Examples

### Multiple

Set `multiple` to select more than one item.

::component-preview
---

name: listbox/multiple
align: center
customize: true
replay: true
---

::

### Groups

Use `ListboxGroup` and `ListboxGroupLabel` to group items.

::component-preview
---

name: listbox/groups
align: center
customize: true
replay: true
---

::

### Filter

Bind `ListboxFilter` with `v-model` and filter your own list. The items that stay glide to their new places, so give each one a stable `key`, not its index.

::component-preview
---

name: listbox/filter
align: center
customize: true
replay: true
---

::

### Form

Set `name` to send the value with a form.

::component-preview
---

name: listbox/form
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the check mark shows and hides at once.

::component-preview
---

name: listbox/no-animation
align: center
customize: true
replay: true
---

::

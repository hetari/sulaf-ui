---
title: Command Stack
description: A searchable command list with nested pages that works inline, in a popover, or in a dialog.
new: true
component: true
links:
  Reka UI:
    Listbox: https://reka-ui.com/docs/components/listbox
  shadcn-vue:
    Command: https://www.shadcn-vue.com/docs/components/command
    Input Group: https://www.shadcn-vue.com/docs/components/input-group
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
item: reka/command-stack
---

::component-preview
---

name: command-stack/basic
align: center
customize: true
replay: true
---

::

`CommandStack` is a command list with pages. An item can open a page, and the input keeps its focus. Use it for a filter menu, a command palette, or a search with steps.

## Installation

::install-tabs{item="reka/command-stack"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  CommandStack,
  CommandStackBreadcrumb,
  CommandStackEmpty,
  CommandStackGroup,
  CommandStackInput,
  CommandStackItem,
  CommandStackList,
  CommandStackPage,
  CommandStackShortcut,
} from "@/components/command-stack";
</script>

<template>
  <CommandStack>
    <CommandStackBreadcrumb />
    <CommandStackInput />
    <CommandStackList>
      <CommandStackEmpty />
      <CommandStackPage value="root">
        <CommandStackGroup>
          <CommandStackItem page="projects">
            <CommandStackShortcut />
          </CommandStackItem>
        </CommandStackGroup>
      </CommandStackPage>
      <CommandStackPage value="projects">
        <CommandStackItem />
      </CommandStackPage>
    </CommandStackList>
  </CommandStack>
</template>
```

## API Reference

::api-reference{item="reka/command-stack"}
::

## Examples

### Popover

A filter menu. Set `selection-mode` on a page to check its items, and bind `v-model` to read them. The demo goes back to the first page when the popover opens.

::component-preview
---

name: command-stack/popover
align: center
customize: true
replay: true
---

::

### Command palette

Put the stack in a `Dialog` and use the `line` input. Press `⌘J` to open it.

::component-preview
---

name: command-stack/dialog
align: center
customize: true
replay: true
---

::

### Async

Show `CommandStackLoading` while a page loads. `CommandStackEmpty` stays hidden until it ends.

::component-preview
---

name: command-stack/async
align: center
customize: true
replay: true
---

::

### No animation

A new page slides in as the old one fades out, and the list glides to its height. With `disableAnimation`, pages, loaded items and check marks change at once, and the list takes its new height without a glide.

::component-preview
---

name: command-stack/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) pattern.

| Key                   | Description                                                 |
| :-------------------- | :---------------------------------------------------------- |
| `ArrowDown / ArrowUp` | Moves the highlight to the next or previous item.           |
| `Home / End`          | Moves the highlight to the first or last item.              |
| `Enter`               | Selects the highlighted item. An item with a page opens it. |
| `Backspace`           | In an empty input, goes back one page.                      |

## Notes

### CommandStack

Built on top of [Command](https://www.shadcn-vue.com/docs/components/command).

The root. It takes the same props and events, except `modelValue`, `defaultValue` and `multiple`.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### CommandStackBreadcrumb

Shows the open pages as a trail. It renders only when `CommandStack` has `show-breadcrumb`. Each page shows its `label`, or its `value` if it has none.

### CommandStackInput

Built on top of [Input Group](https://www.shadcn-vue.com/docs/components/input-group).

The search input. It shows a back button on a nested page, and a search icon on the first page.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### CommandStackList

Built on top of [Command](https://www.shadcn-vue.com/docs/components/command) and [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area).

Holds the pages. It scrolls, and goes back to the top when the page changes. A deeper page slides in from the end side, and an earlier one from the start side.

The list is named "Suggestions". Set `aria-label` or `aria-labelledby` to say what it holds.

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |

### CommandStackEmpty

Built on top of [Command](https://www.shadcn-vue.com/docs/components/command).

Shows when a search finds no item. It hides while a `CommandStackLoading` is on screen.

### CommandStackLoading

Show it while a page loads its items. Put your own content in the slot.

### CommandStackPage

One page of items. Its content renders only while the page is open.

### CommandStackGroup, CommandStackShortcut, CommandStackSeparator

Thin wrappers of the [Command](https://www.shadcn-vue.com/docs/components/command) parts of the same name. `CommandStackGroup` takes a `heading`.

`CommandStackSeparator` has these data attributes:

| Data Attribute       | Value                        |
| :------------------- | :--------------------------- |
| `[data-orientation]` | `"horizontal" \| "vertical"` |

### CommandStackItem

Built on top of [Command](https://www.shadcn-vue.com/docs/components/command).

A row of a page. It takes the props and events of a Reka `ListboxItem`.

On a page with `selectionMode`, selecting an item checks it. `single` keeps one checked item. `multiple` toggles each item.

| Data Attribute       | Value                    |
| :------------------- | :----------------------- |
| `[data-checked]`     | `"true" \| "false"`      |
| `[data-highlighted]` | Present when highlighted |
| `[data-disabled]`    | Present when disabled    |

### useCommandStack

Reads and changes the stack from inside a part. Use it to open a page from custom code.

```vue
<script setup lang="ts">
import { useCommandStack } from "@/components/command-stack";

const { pages, activePage, search, value, pushPage, popPage, setPages, setValue } =
  useCommandStack();
</script>
```

| Return       | Type                                 | Description                 |
| :----------- | :----------------------------------- | :-------------------------- |
| `pages`      | `Ref<string[]>`                      | The open pages.             |
| `activePage` | `ComputedRef<string>`                | The page on screen.         |
| `search`     | `Ref<string>`                        | The search text.            |
| `value`      | `Ref<CommandStackValue>`             | The checked items.          |
| `pushPage`   | `(page: string) => void`             | Opens a page.               |
| `popPage`    | `() => void`                         | Goes back one page.         |
| `setPages`   | `(pages: string[]) => void`          | Replaces the open pages.    |
| `setValue`   | `(value: CommandStackValue) => void` | Replaces the checked items. |

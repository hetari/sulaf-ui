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
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveOmit/
    syncRef: https://vueuse.org/shared/syncRef/
    tryOnScopeDispose: https://vueuse.org/shared/tryOnScopeDispose/
item: reka/command-stack
---

::component-preview
---

name: command-stack/basic
align: center
customize: true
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

### CommandStack

The root. It wraps the shadcn-vue `Command`, so it takes the same props and events, except `modelValue`, `defaultValue` and `multiple`.

| Model     | Type                | Default    | Description                                                     |
| :-------- | :------------------ | :--------- | :-------------------------------------------------------------- |
| `v-model` | `CommandStackValue` | `{}`       | The checked items of each page, by page `value`.                |
| `pages`   | `string[]`          | `["root"]` | The open pages. The last one is on screen. Use `v-model:pages`. |
| `search`  | `string`            | `""`       | The search text. Use `v-model:search`. A new page clears it.    |

Press `Backspace` in an empty input to go back one page.

### CommandStackBreadcrumb

Shows the open pages as a trail. Each page shows its `label`, or its `value` if it has none.

### CommandStackInput

The search input. It shows a back button on a nested page, and a search icon on the first page.

| Prop          | Type                  | Default     | Description                                             |
| :------------ | :-------------------- | :---------- | :------------------------------------------------------ |
| `variant`     | `"default" \| "line"` | `"default"` | `default` is a boxed input. `line` has a bottom border. |
| `placeholder` | `string`              | —           | Used when the open page has no `placeholder`.           |

### CommandStackList

Holds the pages. It scrolls inside a shadcn-vue `ScrollArea`, and goes back to the top when the page changes.

### CommandStackEmpty

Shows when a search finds no item. It hides while a `CommandStackLoading` is on screen.

### CommandStackLoading

Show it while a page loads its items. Put your own content in the slot.

### CommandStackPage

One page of items. Its content renders only while the page is open.

| Prop            | Type                     | Description                                      |
| :-------------- | :----------------------- | :----------------------------------------------- |
| `value`         | `string`                 | Id of the page. The first page is `root`.        |
| `label`         | `string`                 | Name in the breadcrumb. It is read out on open.  |
| `placeholder`   | `string`                 | Placeholder of the input while the page is open. |
| `selectionMode` | `"single" \| "multiple"` | Lets the items of the page be checked.           |

### CommandStackGroup, CommandStackShortcut, CommandStackSeparator

Thin wrappers of the shadcn-vue parts of the same name. `CommandStackGroup` takes a `heading`.

### CommandStackItem

A row of a page. It takes the props and events of a Reka `ListboxItem`.

| Prop    | Type     | Description                                                                   |
| :------ | :------- | :---------------------------------------------------------------------------- |
| `page`  | `string` | Page to open on select. The item shows an arrow.                              |
| `value` | `string` | Identifies the item. On a page with `selectionMode`, it is the checked value. |

On a page with `selectionMode`, selecting an item checks it. `single` keeps one checked item. `multiple` toggles each item. Checked items get `data-checked="true"`.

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

#### Exported types

| Name                          | Shape                      | Description                        |
| :---------------------------- | :------------------------- | :--------------------------------- |
| `CommandStackValue`           | `Record<string, string[]>` | The checked items of each page.    |
| `CommandStackSelectionMode`   | `"single" \| "multiple"`   | How a page checks its items.       |
| `CommandStackPageData`        | `{ label?; placeholder? }` | Text a page registers.             |
| `CommandStackProps`           | —                          | Props of `CommandStack`.           |
| `CommandStackBreadcrumbProps` | —                          | Props of `CommandStackBreadcrumb`. |
| `CommandStackInputProps`      | —                          | Props of `CommandStackInput`.      |
| `CommandStackPageProps`       | —                          | Props of `CommandStackPage`.       |
| `CommandStackItemProps`       | —                          | Props of `CommandStackItem`.       |

### Package exports

```typescript
import {
  CommandStack,
  CommandStackBreadcrumb,
  CommandStackEmpty,
  CommandStackGroup,
  CommandStackInput,
  CommandStackItem,
  CommandStackList,
  CommandStackLoading,
  CommandStackPage,
  CommandStackSeparator,
  CommandStackShortcut,
  useCommandStack,
} from "@/components/command-stack";

export type {
  CommandStackBreadcrumbProps,
  CommandStackInputProps,
  CommandStackItemProps,
  CommandStackPageData,
  CommandStackPageProps,
  CommandStackProps,
  CommandStackSelectionMode,
  CommandStackValue,
} from "@/components/command-stack";
```

## Examples

### Popover

A filter menu. Set `selection-mode` on a page to check its items, and bind `v-model` to read them. The demo goes back to the first page when the popover closes.

::component-preview
---

name: command-stack/popover
align: center
customize: true
---

::

### Command palette

Put the stack in a `Dialog` and use the `line` input. Press `⌘J` to open it.

::component-preview
---

name: command-stack/dialog
align: center
customize: true
---

::

### Async

Show `CommandStackLoading` while a page loads. `CommandStackEmpty` stays hidden until it ends.

::component-preview
---

name: command-stack/async
align: center
customize: true
---

::

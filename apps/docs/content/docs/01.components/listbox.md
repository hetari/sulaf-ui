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
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveOmit/
item: reka/listbox
---

::component-preview
---

name: listbox/basic
align: center
customize: true
---

::

`Listbox` is a list of options that people move through with the keyboard. It is built on Reka UI `Listbox`. Use it when the options should always be visible, such as a list of channels or a filter list. For a popup, use `Select` or `Autocomplete`.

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

### Listbox

| Prop                | Type                          | Default      | Description                                                   |
| :------------------ | :---------------------------- | :----------- | :------------------------------------------------------------ |
| `modelValue`        | `T \| T[]`                    | —            | The selected value, or values with `multiple`. Use `v-model`. |
| `defaultValue`      | `T \| T[]`                    | —            | The start value when you do not use `v-model`.                |
| `multiple`          | `boolean`                     | `false`      | Allows more than one selected item.                           |
| `selectionBehavior` | `"toggle" \| "replace"`       | `"toggle"`   | `replace` selects only the item you pick.                     |
| `orientation`       | `"vertical" \| "horizontal"`  | `"vertical"` | Sets which arrow keys move the highlight.                     |
| `highlightOnHover`  | `boolean`                     | `false`      | Highlights the item under the pointer.                        |
| `by`                | `string \| (a, b) => boolean` | —            | Compares object values.                                       |
| `disabled`          | `boolean`                     | `false`      | Blocks all selection.                                         |
| `name`              | `string`                      | —            | Name sent with the form.                                      |
| `required`          | `boolean`                     | `false`      | Marks the list as required in a form.                         |
| `dir`               | `"ltr" \| "rtl"`              | —            | Text direction. Reka `ConfigProvider` sets the default.       |
| `as`                | `AsTag \| Component`          | `"div"`      | Element or component to render.                               |
| `asChild`           | `boolean`                     | `false`      | Merges the root into its child.                               |

| Event               | Payload                       | Description                   |
| :------------------ | :---------------------------- | :---------------------------- |
| `update:modelValue` | `T \| T[]`                    | The selection changed.        |
| `highlight`         | `{ ref, value } \| undefined` | The highlighted item changed. |
| `entryFocus`        | `Event`                       | Focus moved into the list.    |
| `leave`             | `Event`                       | The pointer left the list.    |

### ListboxFilter

An input that sits above the items. It does not filter for you. Bind it with `v-model`, then filter your own list. It takes every prop of Reka `ListboxFilter`, such as `autoFocus`.

### ListboxContent

Holds the items and scrolls with a shadcn-vue `ScrollArea`. The list is at most 18rem tall.

### ListboxGroup, ListboxGroupLabel

Group related items under a label.

### ListboxItem

| Prop       | Type      | Description                |
| :--------- | :-------- | :------------------------- |
| `value`    | `T`       | The value of the item.     |
| `disabled` | `boolean` | Blocks selecting the item. |

| Event    | Payload | Description               |
| :------- | :------ | :------------------------ |
| `select` | `Event` | The user picked the item. |

The item shows a check mark when it is selected. Pass your own content in the slot.

#### Exported types

| Name                     | Shape | Description                   |
| :----------------------- | :---- | :---------------------------- |
| `ListboxProps`           | —     | Props of `Listbox`.           |
| `ListboxEmits`           | —     | Events of `Listbox`.          |
| `ListboxContentProps`    | —     | Props of `ListboxContent`.    |
| `ListboxFilterProps`     | —     | Props of `ListboxFilter`.     |
| `ListboxFilterEmits`     | —     | Events of `ListboxFilter`.    |
| `ListboxGroupProps`      | —     | Props of `ListboxGroup`.      |
| `ListboxGroupLabelProps` | —     | Props of `ListboxGroupLabel`. |
| `ListboxItemProps`       | —     | Props of `ListboxItem`.       |
| `ListboxItemEmits`       | —     | Events of `ListboxItem`.      |

### Package exports

```typescript
import {
  Listbox,
  ListboxContent,
  ListboxFilter,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
} from "@/components/listbox";

export type {
  ListboxContentProps,
  ListboxEmits,
  ListboxFilterEmits,
  ListboxFilterProps,
  ListboxGroupLabelProps,
  ListboxGroupProps,
  ListboxItemEmits,
  ListboxItemProps,
  ListboxProps,
} from "@/components/listbox";
```

## Examples

### Multiple

Set `multiple` to select more than one item.

::component-preview
---

name: listbox/multiple
align: center
customize: true
---

::

### Groups

Use `ListboxGroup` and `ListboxGroupLabel` to group items.

::component-preview
---

name: listbox/groups
align: center
customize: true
---

::

### Filter

Bind `ListboxFilter` with `v-model` and filter your own list.

::component-preview
---

name: listbox/filter
align: center
customize: true
---

::

### Form

Set `name` to send the value with a form.

::component-preview
---

name: listbox/form
align: center
customize: true
---

::

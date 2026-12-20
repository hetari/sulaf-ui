---
title: Autocomplete
description: Search a list and select one or more items.
new: true
component: true
links:
  Reka UI:
    Combobox: https://reka-ui.com/docs/components/combobox
  shadcn-vue:
    Combobox: https://www.shadcn-vue.com/docs/components/combobox
    Input Group: https://www.shadcn-vue.com/docs/components/input-group
    Spinner: https://www.shadcn-vue.com/docs/components/spinner
item: reka/autocomplete
---

::component-preview
---

name: autocomplete/basic
customize: true
align: center
replay: true
---

::

Use `Autocomplete` when a list is too long to scan. The user types, and the list shows the items that match. `v-model` is the selected item, not the typed text.

For free text with suggestions, use [Reka UI Autocomplete](https://reka-ui.com/docs/components/autocomplete).

## Installation

::install-tabs{item="reka/autocomplete"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteControl,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteLoading,
  AutocompleteTrigger,
} from "@/components/autocomplete";
</script>

<template>
  <Autocomplete>
    <AutocompleteControl>
      <AutocompleteInput />
      <AutocompleteClear />
      <AutocompleteTrigger />
    </AutocompleteControl>
    <AutocompleteContent>
      <AutocompleteLoading />
      <AutocompleteEmpty />
      <AutocompleteList>
        <AutocompleteGroup>
          <AutocompleteLabel />
          <AutocompleteItem />
        </AutocompleteGroup>
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</template>
```

## API Reference

::api-reference{item="reka/autocomplete"}
::

## Examples

### Multiple selection

Add `multiple` and bind an array. The badges above the input show the selection.

::component-preview
---

name: autocomplete/multiple
customize: true
align: center
replay: true
---

::

### Async search

Send `v-model:search-term` to your server. Add `ignore-filter`, so the list shows all results. The values are objects, so the demo sets `by` and `display-value`.

::component-preview
---

name: autocomplete/async
customize: true
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the list opens and closes at once, the chevron flips without a turn, the check mark and the loader show at once, the popup takes its new height without a glide, and the loading spinner stands still.

::component-preview
---

name: autocomplete/no-animation
customize: true
align: center
replay: true
---

::

## Accessibility

Give the input a name with a `<label>` or `aria-label`. A placeholder is not a name.

::item-docs{name="reka/autocomplete"}
::

## RTL

Pass the direction to Reka with `ConfigProvider`, so the list lines up with the input.

```vue
<ConfigProvider dir="rtl">
  <Autocomplete />
</ConfigProvider>
```

## Notes

Each part takes a `class`. Each part with a Reka UI part also takes all its props and events.

### Autocomplete

It takes all [Combobox root props and events](https://reka-ui.com/docs/components/combobox#root).

### AutocompleteInput

Set `displayValue` when the value is an object, or when it is not the text of the item. Without it, an object leaves the input empty.

### AutocompleteItem

It emits `select`. Call `event.preventDefault()` to stop the selection.

### Other parts

| Part                  | Reka UI part                                                      | Notes                                                                           |
| :-------------------- | :---------------------------------------------------------------- | :------------------------------------------------------------------------------ |
| `AutocompleteControl` | [Anchor](https://reka-ui.com/docs/components/combobox#anchor)     | Input group around the input and buttons. `class` goes to the group.            |
| `AutocompleteClear`   | [Cancel](https://reka-ui.com/docs/components/combobox#cancel)     | Clears the input text. It is not in the tab order. The slot replaces the icon.  |
| `AutocompleteTrigger` | [Trigger](https://reka-ui.com/docs/components/combobox#trigger)   | Opens and closes the list. The slot replaces the icon.                          |
| `AutocompleteContent` | [Content](https://reka-ui.com/docs/components/combobox#content)   | As wide as the control. `position="popper"`, `align="start"`, `sideOffset="8"`. |
| `AutocompleteList`    | [Viewport](https://reka-ui.com/docs/components/combobox#viewport) | Scrolls the items.                                                              |
| `AutocompleteEmpty`   | [Empty](https://reka-ui.com/docs/components/combobox#empty)       | Shows when no item matches.                                                     |
| `AutocompleteLoading` | None                                                              | Status message. Show it with `v-if`. The slot replaces the text.                |
| `AutocompleteGroup`   | [Group](https://reka-ui.com/docs/components/combobox#group)       | Hides when none of its items match.                                             |
| `AutocompleteLabel`   | [Label](https://reka-ui.com/docs/components/combobox#label)       | Title of a group.                                                               |

`AutocompleteContent` does not take `sticky`.

The buttons have the names `Clear` and `Toggle autocomplete options`. Set `aria-label` to change a name, for example to translate it.

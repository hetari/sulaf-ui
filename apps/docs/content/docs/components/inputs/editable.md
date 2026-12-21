---
title: Editable
description: A text field that shows as plain text and switches to an input for inline edits.
new: true
component: true
links:
  Reka UI:
    Editable: https://reka-ui.com/docs/components/editable
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/editable
---

::component-preview
---

name: editable/basic
align: center
customize: true
replay: true
---

::

`Editable` shows a value as text. When the user focuses it, it turns into an input. Use it for titles, names and other short text that people fix in place.

## Installation

::install-tabs{item="reka/editable"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Editable,
  EditableArea,
  EditableCancelTrigger,
  EditableEditTrigger,
  EditableInput,
  EditablePreview,
  EditableSubmitTrigger,
} from "@/components/editable";
</script>

<template>
  <Editable>
    <EditableArea>
      <EditablePreview />
      <EditableInput />
    </EditableArea>
    <EditableEditTrigger />
    <EditableSubmitTrigger />
    <EditableCancelTrigger />
  </Editable>
</template>
```

## API Reference

::api-reference{item="reka/editable"}
::

## Examples

### Controls

Set `activation-mode="none"` and `submit-mode="none"`. Then buttons start, save and cancel the edit.

::component-preview
---

name: editable/controls
align: center
customize: true
replay: true
---

::

### Controlled

Bind the draft with `v-model`. The `submit` event gives the saved value.

::component-preview
---

name: editable/controlled
align: center
customize: true
replay: true
---

::

### Form

Set `name` to send the value with a form. Set `id` to link a label.

::component-preview
---

name: editable/form
align: center
customize: true
replay: true
---

::

### Textarea

Render the input as a `textarea` for longer text.

::component-preview
---

name: editable/textarea
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the buttons swap at once, with no fade or zoom.

::component-preview
---

name: editable/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

`EditableInput` is a native input, so it keeps the usual text keys. The triggers are buttons.

| Key      | Description                                                                           |
| :------- | :------------------------------------------------------------------------------------ |
| `Tab`    | Moves focus to the preview. With `activation-mode="focus"`, this starts editing.      |
| `Enter`  | Saves the change when `submit-mode` is `enter` or `both`. On a button, it presses it. |
| `Escape` | Cancels the change and restores the old value.                                        |

## Notes

### Editable

The default slot gives `isEditing`, `isEmpty`, `modelValue`, `edit`, `submit` and `cancel`.

### EditableArea

Holds `EditablePreview` and `EditableInput`. It shows one of them at a time.

| Data Attribute             | Value                           |
| :------------------------- | :------------------------------ |
| `[data-placeholder-shown]` | Present while not editing       |
| `[data-focused]`           | Present while editing           |
| `[data-empty]`             | Present when the value is empty |
| `[data-readonly]`          | Present when read only          |
| `[data-disabled]`          | Present when disabled           |

### EditablePreview

The text shown while the user is not editing. Use `class` to style it.

| Data Attribute             | Value                     |
| :------------------------- | :------------------------ |
| `[data-placeholder-shown]` | Present while not editing |

### EditableInput

The input shown while editing. It has the default name `editable input`. Pass `aria-label` or use a `<label>` to name it. Use `as="textarea"` for more than one line.

| Data Attribute    | Value                  |
| :---------------- | :--------------------- |
| `[data-disabled]` | Present when disabled  |
| `[data-readonly]` | Present when read only |

### EditableEditTrigger, EditableSubmitTrigger, EditableCancelTrigger

[Buttons](https://www.shadcn-vue.com/docs/components/button) that start editing, save, and cancel.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

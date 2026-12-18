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

### Editable

| Prop                | Type                                          | Default           | Description                                                            |
| :------------------ | :-------------------------------------------- | :---------------- | :--------------------------------------------------------------------- |
| `modelValue`        | `string \| null`                              | —                 | The value. Use `v-model`.                                              |
| `defaultValue`      | `string`                                      | —                 | The start value when you do not use `v-model`.                         |
| `placeholder`       | `string \| { edit: string; preview: string }` | `"Enter text..."` | Text shown when the value is empty.                                    |
| `activationMode`    | `"focus" \| "dblclick" \| "none"`             | `"focus"`         | What starts editing. `none` leaves it to `EditableEditTrigger`.        |
| `submitMode`        | `"blur" \| "enter" \| "both" \| "none"`       | `"blur"`          | What saves the change. `none` leaves it to `EditableSubmitTrigger`.    |
| `startWithEditMode` | `boolean`                                     | —                 | Starts in edit mode.                                                   |
| `autoResize`        | `boolean`                                     | `false`           | Grows the input with its text.                                         |
| `selectOnFocus`     | `boolean`                                     | `false`           | Selects the text when editing starts.                                  |
| `maxLength`         | `number`                                      | —                 | Longest text the input accepts.                                        |
| `disabled`          | `boolean`                                     | `false`           | Blocks editing.                                                        |
| `readonly`          | `boolean`                                     | —                 | Shows the value and blocks editing.                                    |
| `required`          | `boolean`                                     | `false`           | Marks the input as required in a form.                                 |
| `name`              | `string`                                      | —                 | Name sent with the form.                                               |
| `id`                | `string`                                      | —                 | Id of the root. Point a `<label for>` at it.                           |
| `dir`               | `"ltr" \| "rtl"`                              | —                 | Text direction. Reka `ConfigProvider` sets the default.                |
| `as`                | `AsTag \| Component`                          | `"div"`           | Element or component to render.                                        |
| `asChild`           | `boolean`                                     | `false`           | Merges the root into its child.                                        |
| `disableAnimation`  | `boolean`                                     | `false`           | Turns all animation off. Reduced motion is followed even when `false`. |

| Event               | Payload                          | Description               |
| :------------------ | :------------------------------- | :------------------------ |
| `update:modelValue` | `string`                         | The value changed.        |
| `submit`            | `string \| null`                 | The user saved the value. |
| `update:state`      | `"edit" \| "submit" \| "cancel"` | The field changed state.  |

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

| Prop      | Type               | Default                                                | Description          |
| :-------- | :----------------- | :----------------------------------------------------- | :------------------- |
| `variant` | `Button` `variant` | `ghost` (edit), `default` (submit), `outline` (cancel) | Style of the button. |
| `size`    | `Button` `size`    | `"sm"`                                                 | Size of the button.  |

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### Exported types

| Name                         | Shape | Description                       |
| :--------------------------- | :---- | :-------------------------------- |
| `EditableProps`              | —     | Props of `Editable`.              |
| `EditableEmits`              | —     | Events of `Editable`.             |
| `EditableAreaProps`          | —     | Props of `EditableArea`.          |
| `EditablePreviewProps`       | —     | Props of `EditablePreview`.       |
| `EditableInputProps`         | —     | Props of `EditableInput`.         |
| `EditableEditTriggerProps`   | —     | Props of `EditableEditTrigger`.   |
| `EditableSubmitTriggerProps` | —     | Props of `EditableSubmitTrigger`. |
| `EditableCancelTriggerProps` | —     | Props of `EditableCancelTrigger`. |

### Package exports

```typescript
import {
  Editable,
  EditableArea,
  EditableCancelTrigger,
  EditableEditTrigger,
  EditableInput,
  EditablePreview,
  EditableSubmitTrigger,
} from "@/components/editable";

export type {
  EditableAreaProps,
  EditableCancelTriggerProps,
  EditableEditTriggerProps,
  EditableEmits,
  EditableInputProps,
  EditablePreviewProps,
  EditableProps,
  EditableSubmitTriggerProps,
} from "@/components/editable";
```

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

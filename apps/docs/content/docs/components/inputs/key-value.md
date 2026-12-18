---
title: Key Value
description: A list of key and value inputs with paste, validation and form support.
new: true
component: true
links:
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Input: https://www.shadcn-vue.com/docs/components/input
item: reka/key-value
---

::component-preview
---

name: key-value/basic
align: center
customize: true
replay: true
---

::

`KeyValue` lets people edit a list of key and value pairs, such as environment variables or HTTP headers. They can paste many lines at once, and the list checks each pair as they type.

## Installation

::install-tabs{item="reka/key-value"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  KeyValue,
  KeyValueAdd,
  KeyValueError,
  KeyValueItem,
  KeyValueKeyInput,
  KeyValueList,
  KeyValueRemove,
  KeyValueValueInput,
} from "@/components/key-value";
</script>

<template>
  <KeyValue>
    <KeyValueList v-slot="{ pairs }">
      <KeyValueItem v-for="pair in pairs" :key="pair.id" :pair="pair">
        <KeyValueKeyInput />
        <KeyValueValueInput />
        <KeyValueRemove />
        <KeyValueError field="key" />
        <KeyValueError field="value" />
      </KeyValueItem>
    </KeyValueList>
    <KeyValueAdd />
  </KeyValue>
</template>
```

## API Reference

### KeyValue

The root. Bind the pairs with `v-model`. Each pair is `{ id, key, value }`. Use `createKeyValuePair(key, value)` to make one.

| Prop                 | Type                 | Default | Description                                                             |
| :------------------- | :------------------- | :------ | :---------------------------------------------------------------------- |
| `modelValue`         | `KeyValuePair[]`     | `[]`    | The pairs. Use `v-model`.                                               |
| `maxItems`           | `number`             | —       | Most pairs in the list. The add button stops at this number.            |
| `minItems`           | `number`             | `0`     | Fewest pairs in the list. The remove buttons stop at this number.       |
| `allowDuplicateKeys` | `boolean`            | `false` | Allows two pairs with the same key.                                     |
| `trim`               | `boolean`            | `true`  | Trims text when you leave a field and when you paste.                   |
| `stripQuotes`        | `boolean`            | `true`  | Removes quotes around a pasted key or value.                            |
| `validateKey`        | `KeyValueValidator`  | —       | Returns an error message for a key, or nothing if it is valid.          |
| `validateValue`      | `KeyValueValidator`  | —       | Returns an error message for a value, or nothing if it is valid.        |
| `disabled`           | `boolean`            | `false` | Blocks all changes.                                                     |
| `readonly`           | `boolean`            | `false` | Shows the pairs and blocks changes.                                     |
| `name`               | `string`             | —       | Name sent with the form. The value is a JSON array of `{ key, value }`. |
| `form`               | `string`             | —       | Id of the form that owns the hidden input.                              |
| `disableAnimation`   | `boolean`            | `false` | Turns all animation off. Reduced motion is followed even when `false`.  |
| `as`                 | `AsTag \| Component` | `"div"` | Element or component to render.                                         |
| `asChild`            | `boolean`            | `false` | Merges the root into its child.                                         |

| Data Attribute    | Value                            |
| :---------------- | :------------------------------- |
| `[data-disabled]` | Present when disabled            |
| `[data-readonly]` | Present when read only           |
| `[data-invalid]`  | Present when a pair has an error |

### KeyValueList

Holds the rows. Its slot gives `pairs`, so you can loop over them. With `asChild`, rows appear and leave without animation.

### KeyValueItem

One row. Pass the `pair` it shows, and give it the pair `id` as `key`. Put the inputs, the remove button and the errors inside it.

| Prop   | Type           | Description          |
| :----- | :------------- | :------------------- |
| `pair` | `KeyValuePair` | The pair of the row. |

| Data Attribute   | Value                              |
| :--------------- | :--------------------------------- |
| `[data-invalid]` | Present when the pair has an error |

### KeyValueKeyInput, KeyValueValueInput

[Inputs](https://www.shadcn-vue.com/docs/components/input) for the key and the value. Other attributes, such as `placeholder` and `maxlength`, go to the `<input>`. Each one has the default label `Key 1`, `Value 1`, and so on. Pass `aria-label` to change it.

Paste `KEY=value`, `KEY: value` or tab separated lines into a key input to add one pair for each line. An empty row takes the first pair. A value input reads a paste as pairs only when it has more than one line.

### KeyValueRemove, KeyValueAdd

[Buttons](https://www.shadcn-vue.com/docs/components/button) that remove the pair of the row and add an empty pair. Pass your own content in the slot. After a pair is removed, focus moves to a neighbor row.

| Prop      | Type               | Default                           | Description          |
| :-------- | :----------------- | :-------------------------------- | :------------------- |
| `variant` | `Button` `variant` | `ghost` (remove), `outline` (add) | Style of the button. |
| `size`    | `Button` `size`    | `icon` (remove), `sm` (add)       | Size of the button.  |

### KeyValueError

Shows the error of one field of the row. It renders nothing when there is no error. The message is the default slot.

| Prop    | Type               | Description          |
| :------ | :----------------- | :------------------- |
| `field` | `"key" \| "value"` | The field to report. |

A key is an error when it is empty and its value is not, when it repeats another key, or when `validateKey` returns a message.

### Helpers

| Function                                  | Description                                                                                         |
| :---------------------------------------- | :-------------------------------------------------------------------------------------------------- |
| `createKeyValuePair(key?, value?)`        | Makes a pair with a new `id`.                                                                       |
| `parsePairs(text, { trim, stripQuotes })` | Reads pasted text into `{ key, value }` objects. Use it to import pairs from a file or a text area. |

#### Exported types

| Name                  | Shape                                        | Description                                  |
| :-------------------- | :------------------------------------------- | :------------------------------------------- |
| `KeyValuePair`        | `{ id: string; key: string; value: string }` | One pair.                                    |
| `KeyValueErrors`      | `{ key?: string; value?: string }`           | The errors of one pair.                      |
| `KeyValueValidator`   | `(text, pair) => string \| undefined`        | Checks a key or a value.                     |
| `KeyValueProps`       | —                                            | Props of `KeyValue`.                         |
| `KeyValueListProps`   | —                                            | Props of `KeyValueList`.                     |
| `KeyValueItemProps`   | —                                            | Props of `KeyValueItem`.                     |
| `KeyValueInputProps`  | —                                            | Props of both input parts.                   |
| `KeyValueButtonProps` | —                                            | Props of `KeyValueRemove` and `KeyValueAdd`. |
| `KeyValueErrorProps`  | —                                            | Props of `KeyValueError`.                    |

### Package exports

```typescript
import {
  KeyValue,
  KeyValueAdd,
  KeyValueError,
  KeyValueItem,
  KeyValueKeyInput,
  KeyValueList,
  KeyValueRemove,
  KeyValueValueInput,
  createKeyValuePair,
  parsePairs,
} from "@/components/key-value";

export type {
  KeyValueButtonProps,
  KeyValueErrorProps,
  KeyValueErrors,
  KeyValueInputProps,
  KeyValueItemProps,
  KeyValueListProps,
  KeyValuePair,
  KeyValueProps,
  KeyValueValidator,
} from "@/components/key-value";
```

## Accessibility

### Keyboard Interactions

| Key     | Description                                                                                                     |
| :------ | :-------------------------------------------------------------------------------------------------------------- |
| `Tab`   | Moves between inputs and buttons.                                                                               |
| `Enter` | In a key input, moves to its value. In a value input, moves to the next key, or adds a pair after the last row. |

## Examples

### Validation

Pass `validateKey` and `validateValue`. Set `max-items` to cap the list.

::component-preview
---

name: key-value/validation
align: center
customize: true
replay: true
---

::

### Form

Set `name` to send the pairs with a form as JSON.

::component-preview
---

name: key-value/form
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, pairs and errors appear and leave at once.

::component-preview
---

name: key-value/no-animation
align: center
customize: true
replay: true
---

::

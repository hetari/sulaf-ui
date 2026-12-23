---
title: Password Input
description: A password input with a button that shows or hides the password.
new: true
component: true
links:
  shadcn-vue:
    Input Group: https://www.shadcn-vue.com/docs/components/input-group
item: reka/password-input
---

::component-preview
---

name: password-input/basic
align: center
customize: true
---

::

`PasswordInput` hides what the user types and has a button that shows it. Use it in sign-in, sign-up and change password forms. It hides the password again when the form is sent, so that password managers can offer to save it.

## Installation

::install-tabs{item="reka/password-input"}
::

## Layout

Import the component and use it like an `Input`.

```vue
<script setup lang="ts">
import { PasswordInput } from "@/components/password-input";
</script>

<template>
  <PasswordInput />
</template>
```

## API Reference

### PasswordInput

Built on top of [Input Group](https://www.shadcn-vue.com/docs/components/input-group).

It also takes every attribute and event of an `<input>`, such as `name`, `placeholder` and `required`. They go to the input. `class` goes to the wrapper.

::api-reference{item="reka/password-input"}
::

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-visible]`  | Present when shown    |
| `[data-disabled]` | Present when disabled |

## Examples

### Sign-in form

Point a label at `id`, and set `name` to send the password with the form.

::component-preview
---

name: password-input/form
align: center
customize: true
---

::

### Leading icon

Put an `InputGroupAddon` in the default slot.

::component-preview
---

name: password-input/leading-icon
align: center
customize: true
---

::

### Confirm password

Bind one `v-model:visible` to both fields, so that one button shows both.

::component-preview
---

name: password-input/confirm
align: center
customize: true
---

::

## Accessibility

### Keyboard Interactions

The button follows the [WAI-ARIA toggle button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Give the input a `<label>` or an `aria-label`.

| Key              | Description                                      |
| :--------------- | :----------------------------------------------- |
| `Tab`            | Moves focus from the input to the toggle button. |
| `Enter`, `Space` | Shows or hides the password.                     |

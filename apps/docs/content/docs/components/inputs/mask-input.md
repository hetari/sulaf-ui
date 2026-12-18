---
title: Mask Input
description: An input that formats what you type with a pattern, such as a phone number, a date or a card number.
new: true
component: true
links:
  shadcn-vue:
    Input: https://www.shadcn-vue.com/docs/components/input
item: reka/mask-input
---

::component-preview
---

name: mask-input/basic
align: center
customize: true
---

::

`MaskInput` formats text while the user types. Pick a preset such as `phone`, or write your own pattern. It is a shadcn-vue `Input` with its own mask logic and no extra package. It is a port of the [Dice UI Mask Input](https://diceui.com/docs/components/base/mask-input).

## Installation

::install-tabs{item="reka/mask-input"}
::

## Layout

Import the component and use it like an `Input`.

```vue
<script setup lang="ts">
import { MaskInput } from "@/components/mask-input";
</script>

<template>
  <MaskInput mask="phone" />
</template>
```

## API Reference

### MaskInput

Built on top of [Input](https://www.shadcn-vue.com/docs/components/input).

It also takes every attribute of an `<input>`, such as `name`.

| Prop              | Type                            | Default      | Description                                                          |
| :---------------- | :------------------------------ | :----------- | :------------------------------------------------------------------- |
| `modelValue`      | `string`                        | —            | The masked text. Use `v-model`.                                      |
| `defaultValue`    | `string`                        | —            | The start value when you do not use `v-model`.                       |
| `mask`            | `MaskPatternKey \| MaskPattern` | —            | A preset name, or your own pattern.                                  |
| `maskPlaceholder` | `string`                        | —            | A hint such as `(___) ___-____`. It shows while the input has focus. |
| `currency`        | `string`                        | `"USD"`      | Currency code for the `currency` preset.                             |
| `locale`          | `string`                        | `"en-US"`    | Number format for the `currency` preset.                             |
| `validationMode`  | `ValidationMode`                | `"onChange"` | When the `validate` event fires.                                     |
| `invalid`         | `boolean`                       | `false`      | Marks the input as invalid.                                          |
| `withoutMask`     | `boolean`                       | `false`      | Turns the mask off.                                                  |
| `placeholder`     | `string`                        | —            | Placeholder when the input has no focus.                             |
| `inputmode`       | `string`                        | —            | Keyboard type. Each preset sets a default.                           |
| `min`, `max`      | `number \| string`              | `0`, `100`   | Range for the `percentage` preset.                                   |
| `maxlength`       | `number`                        | —            | Longest text. A pattern with `#` sets it from the pattern.           |
| `disabled`        | `boolean`                       | `false`      | Blocks editing.                                                      |
| `readonly`        | `boolean`                       | `false`      | Shows the value and blocks editing.                                  |
| `required`        | `boolean`                       | `false`      | Marks the input as required in a form.                               |

| Event               | Payload                              | Description                                          |
| :------------------ | :----------------------------------- | :--------------------------------------------------- |
| `update:modelValue` | `masked: string`                     | The text changed.                                    |
| `valueChange`       | `masked: string, unmasked: string`   | The text changed. `unmasked` has no mask characters. |
| `validate`          | `isValid: boolean, unmasked: string` | The value was checked. `validationMode` picks when.  |

A form sends the masked text. Use `valueChange` for the unmasked text.

| Data Attribute    | Value                  |
| :---------------- | :--------------------- |
| `[data-invalid]`  | Present when `invalid` |
| `[data-disabled]` | Present when disabled  |
| `[data-readonly]` | Present when read only |
| `[data-required]` | Present when required  |

#### Validation modes

| Mode        | The `validate` event fires                    |
| :---------- | :-------------------------------------------- |
| `onChange`  | On every change.                              |
| `onBlur`    | When the input loses focus.                   |
| `onTouched` | On blur first, then on every change.          |
| `all`       | On every change and on blur.                  |
| `onSubmit`  | Never. Check the value when the form is sent. |

The event does not mark the input. Pass the result to `invalid`.

### Presets

| Preset               | Pattern                            | Example               | Valid when                                  |
| :------------------- | :--------------------------------- | :-------------------- | :------------------------------------------ |
| `phone`              | `(###) ###-####`                   | `(555) 123-4567`      | 10 digits                                   |
| `ssn`                | `###-##-####`                      | `123-45-6789`         | 9 digits                                    |
| `date`               | `##/##/####`                       | `12/25/2023`          | Real date, MM/DD/YYYY                       |
| `time`               | `##:##`                            | `14:30`               | Hours below 24, minutes below 60            |
| `creditCard`         | `#### #### #### #### ###`          | `1234 5678 9012 3456` | 13 to 19 digits, Luhn check                 |
| `creditCardExpiry`   | `##/##`                            | `12/25`               | Month 01 to 12, not in the past (MM/YY)     |
| `creditCardCvc`      | `####`                             | `123`                 | 3 or 4 digits                               |
| `zipCode`            | `#####`                            | `12345`               | 5 digits                                    |
| `zipCodeExtended`    | `#####-####`                       | `12345-6789`          | 9 digits                                    |
| `canadianPostalCode` | `### ###`                          | `K1A 0B1`             | Letter, digit, letter, digit, letter, digit |
| `currency`           | Formatted with `Intl.NumberFormat` | `$1,234.56`           | A number of 0 or more, two decimals         |
| `percentage`         | `##.##%`                           | `12.34%`              | From `min` to `max`                         |
| `licensePlate`       | `###-###`                          | `ABC-123`             | 6 letters or digits                         |
| `ipv4`               | `###.###.###.###`                  | `192.168.1.1`         | Four parts, each from 0 to 255              |
| `macAddress`         | `##:##:##:##:##:##`                | `00:1B:44:11:3A:B7`   | 12 hex digits                               |
| `isbn`               | `###-#-###-#####-#`                | `978-0-123-45678-9`   | 13 digits                                   |
| `ein`                | `##-#######`                       | `12-3456789`          | 9 digits                                    |
| `iban`               | `#### #### …`                      | `GB82 WEST 1234 5698` | 15 to 34 letters or digits                  |

The `currency` preset puts the symbol where the locale puts it, such as `1.234,56 €` for `de-DE`.

### Custom pattern

Pass an object as `mask`.

| Field       | Type                                                 | Description                                                                |
| :---------- | :--------------------------------------------------- | :------------------------------------------------------------------------- |
| `pattern`   | `string`                                             | Each `#` is one character of the value. Every other character is the mask. |
| `transform` | `(value: string, opts?: TransformOptions) => string` | Turns the text into the unmasked value. The default keeps digits.          |
| `validate`  | `(value: string, opts?: ValidateOptions) => boolean` | Checks the unmasked value.                                                 |

#### Exported types

| Name               | Shape                                | Description                     |
| :----------------- | :----------------------------------- | :------------------------------ |
| `MaskInputProps`   | —                                    | Props of `MaskInput`.           |
| `MaskInputEmits`   | —                                    | Events of `MaskInput`.          |
| `MaskPatternKey`   | `"phone" \| "ssn" \| …`              | Names of the presets.           |
| `MaskPattern`      | `{ pattern, transform?, validate? }` | A custom pattern.               |
| `ValidationMode`   | `"onChange" \| "onBlur" \| …`        | When `validate` fires.          |
| `TransformOptions` | `{ currency?, locale? }`             | Second argument of `transform`. |
| `ValidateOptions`  | `{ min?, max? }`                     | Second argument of `validate`.  |

### Package exports

```typescript
import {
  applyCurrencyMask,
  applyMask,
  applyPercentageMask,
  getUnmaskedValue,
  MASK_PATTERNS,
  MaskInput,
  unmaskCurrencyValue,
  useMaskInput,
} from "@/components/mask-input";

export type {
  MaskInputEmits,
  MaskInputProps,
  MaskPattern,
  MaskPatternKey,
  TransformOptions,
  ValidateOptions,
  ValidationMode,
} from "@/components/mask-input";
```

## Examples

### Presets

Pick a preset. The text below the input shows the masked and the unmasked value.

::component-preview
---

name: mask-input/presets
align: center
customize: true
---

::

### Currency

Set `currency` and `locale`. The unmasked value is a plain number.

::component-preview
---

name: mask-input/currency
align: center
customize: true
---

::

### Custom pattern

Pass an object with your own `pattern`, `transform` and `validate`.

::component-preview
---

name: mask-input/custom
align: center
customize: true
---

::

### Validation

The `validate` event gives the result. Pass it to `invalid`. This demo checks on blur.

::component-preview
---

name: mask-input/validation
align: center
customize: true
---

::

### Form

Set `name` to send the masked text with a form.

::component-preview
---

name: mask-input/form
align: center
customize: true
---

::

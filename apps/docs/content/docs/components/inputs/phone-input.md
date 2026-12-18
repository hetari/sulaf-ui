---
title: Phone Input
description: Enter a phone number with a country list, formatting and validation.
new: true
component: true
links:
  Reka UI:
    Popover: https://reka-ui.com/docs/components/popover
    Listbox: https://reka-ui.com/docs/components/listbox
  shadcn-vue:
    Command: https://www.shadcn-vue.com/docs/components/command
    Popover: https://www.shadcn-vue.com/docs/components/popover
    Input Group: https://www.shadcn-vue.com/docs/components/input-group
    Button: https://www.shadcn-vue.com/docs/components/button
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
item: reka/phone-input
---

::component-preview
---

name: phone-input/basic
customize: true
align: center
replay: true
---

::

`PhoneInput` collects phone numbers from many countries. It formats the number while you type. A number that starts with `+` or `00` also selects its country.

## Installation

::install-tabs{item="reka/phone-input"}
::

::callout
The CLI adds the `success` and `warning` colors to your CSS.
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  PhoneInput,
  PhoneInputClear,
  PhoneInputCountrySelect,
  PhoneInputField,
} from "@/components/phone-input";
</script>

<template>
  <PhoneInput>
    <PhoneInputCountrySelect />
    <PhoneInputField />
    <PhoneInputClear />
  </PhoneInput>
</template>
```

## API Reference

### PhoneInput

Built on top of [Input Group](https://www.shadcn-vue.com/docs/components/input-group).

| Prop                | Type                                              | Default          | Description                                                         |
| :------------------ | :------------------------------------------------ | :--------------- | :------------------------------------------------------------------ |
| `modelValue`        | `string`                                          | —                | The text in the field. `v-model`.                                   |
| `country`           | `CountryCode`                                     | `defaultCountry` | The selected country. `v-model:country`.                            |
| `defaultCountry`    | `CountryCode`                                     | `"YE"`           | The country to start with when `country` is empty.                  |
| `countries`         | `CountryOption[]`                                 | All countries    | Countries in the list. See [Allowed countries](#allowed-countries). |
| `format`            | `"international" \| "national" \| "e164"`         | `"national"`     | How the field writes the number. See [Formats](#formats).           |
| `variant`           | `"default" \| "success" \| "warning" \| "danger"` | `"default"`      | Colors of the field.                                                |
| `autoDetectCountry` | `boolean`                                         | `true`           | Selects the country of a number with a calling code.                |
| `locale`            | `string`                                          | Browser language | Language of the country names.                                      |
| `placeholder`       | `string`                                          | `"Phone number"` | Placeholder of the field.                                           |
| `name`              | `string`                                          | `"phone"`        | Name of the input, for forms.                                       |
| `autocomplete`      | `string`                                          | `"tel"`          | Autocomplete hint of the input.                                     |
| `required`          | `boolean`                                         | `false`          | Marks the input as required.                                        |
| `disabled`          | `boolean`                                         | `false`          | Turns off every part.                                               |
| `disableAnimation`  | `boolean`                                         | `false`          | Turns all animation off.                                            |
| `class`             | `string`                                          | —                | Classes on the wrapper.                                             |

| Emit                | Payload               | Description                                  |
| :------------------ | :-------------------- | :------------------------------------------- |
| `update:modelValue` | `string \| undefined` | The number changed.                          |
| `update:country`    | `CountryCode`         | The country changed.                         |
| `countryChange`     | `CountryCode`         | The user or a typed number picked a country. |
| `clear`             | —                     | The user cleared the field.                  |

`v-model` holds the text in the field, such as `(415) 555-2671`. To get the E.164 number, call `parsePhone(phone, country)?.number`. A native form submit also sends the text in the field.

The country list, the flag and the clear button animate when they change. With reduced motion, they only fade. `disableAnimation` turns off all animation in every part.

The default slot takes the parts.

| Data Attribute            | Value                                            |
| :------------------------ | :----------------------------------------------- |
| `[data-country]`          | ISO country code, such as `"US"`                 |
| `[data-validation-state]` | `"empty" \| "valid"` or a `PhoneValidationError` |
| `[data-valid]`            | `"true" \| "false"`                              |
| `[data-invalid]`          | `"true" \| "false"`                              |
| `[data-disabled]`         | `"true" \| "false"`                              |

### PhoneInputField

A `tel` input. It takes all input attributes and events.

| Prop       | Type      | Default | Description              |
| :--------- | :-------- | :------ | :----------------------- |
| `disabled` | `boolean` | `false` | Disables the field only. |
| `class`    | `string`  | —       | Classes on the input.    |

The field sets `aria-invalid` when `variant` is `danger`. Set `aria-invalid` yourself to change that.

It has the same `data-country`, `data-validation-state`, `data-valid` and `data-invalid` attributes as `PhoneInput`.

### PhoneInputCountrySelect

Built on top of [Popover](https://www.shadcn-vue.com/docs/components/popover), [Command](https://www.shadcn-vue.com/docs/components/command), [Button](https://www.shadcn-vue.com/docs/components/button) and [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area).

It takes all [Reka UI root](https://reka-ui.com/docs/components/popover#root) and [content](https://reka-ui.com/docs/components/popover#content) props and events, except `sticky`. Other attributes go to the button.

| Prop              | Type      | Default   | Description                                |
| :---------------- | :-------- | :-------- | :----------------------------------------- |
| `showCountryName` | `boolean` | `false`   | Shows names on the button and in the list. |
| `showFlag`        | `boolean` | `true`    | Shows flags on the button and in the list. |
| `align`           | `string`  | `"start"` | Alignment of the list.                     |
| `class`           | `string`  | —         | Classes on the button.                     |

| Data Attribute | Value                |
| :------------- | :------------------- |
| `[data-state]` | `"open" \| "closed"` |

### PhoneInputClear

Built on top of [Input Group](https://www.shadcn-vue.com/docs/components/input-group).

Shows when the field has a value. It takes the `InputGroupButton` props `variant`, `size`, `as` and `asChild`, and `class`. `size` is `"icon-sm"` by default. The slot replaces the icon.

### PhoneFieldCountryFlag

An emoji flag. Some systems, such as Windows, show two letters in place of it.

| Prop          | Type          | Default | Description                                     |
| :------------ | :------------ | :------ | :---------------------------------------------- |
| `countryCode` | `CountryCode` | —       | Country of the flag.                            |
| `alt`         | `string`      | —       | Name of the flag. Without it, it is decoration. |
| `class`       | `string`      | —       | Classes on the flag.                            |

### Functions

| Function                  | Signature                                    | Description                                   |
| :------------------------ | :------------------------------------------- | :-------------------------------------------- |
| `validatePhoneNumber`     | `(phone, country?) => PhoneValidationResult` | Success, or why it failed. Empty text passes. |
| `getPhoneValidationState` | `(phone, country?) => PhoneValidationState`  | `"empty"`, `"valid"`, or the error.           |
| `parsePhone`              | `(value, country) => PhoneNumber \| null`    | Parses a number. `.number` is the E.164 form. |
| `buildCountryOptions`     | `(locale?) => CountryOption[]`               | All countries with name and calling code.     |

#### Exported types

| Name                           | Shape                                             | Description                      |
| :----------------------------- | :------------------------------------------------ | :------------------------------- |
| `PhoneInputProps`              | Props of the root                                 | See **PhoneInput**.              |
| `PhoneInputClearProps`         | `{ variant, size, class, as, asChild }`           | See **PhoneInputClear**.         |
| `PhoneInputEmits`              | Events of the root                                | See **PhoneInput**.              |
| `PhoneInputCountrySelectProps` | Popover props and `showCountryName`               | See **PhoneInputCountrySelect**. |
| `PhoneInputFieldProps`         | `{ class, disabled }`                             | See **PhoneInputField**.         |
| `PhoneFieldCountryFlagProps`   | `{ countryCode, alt, class }`                     | See **PhoneFieldCountryFlag**.   |
| `PhoneInputVariant`            | `"default" \| "success" \| "warning" \| "danger"` | Variant names.                   |
| `PhoneFormat`                  | `"international" \| "national" \| "e164"`         | Format names.                    |
| `CountryOption`                | `{ code, label, callingCode }`                    | One country in the list.         |
| `CountryCode`                  | From `libphonenumber-js`                          | Two-letter country code.         |
| `PhoneValidationError`         | `"TOO_SHORT" \| "TOO_LONG" \| ...`                | Why a number is not valid.       |
| `PhoneValidationResult`        | `{ success: true } \| { success: false, error }`  | Result of `validatePhoneNumber`. |
| `PhoneValidationState`         | `"empty" \| "valid" \| PhoneValidationError`      | State of a number.               |

### Package exports

The `phoneInput…Variants` names are the class variants of the parts.

```typescript
import {
  PhoneFieldCountryFlag,
  PhoneInput,
  PhoneInputClear,
  PhoneInputCountrySelect,
  PhoneInputField,
  buildCountryOptions,
  getPhoneValidationState,
  parsePhone,
  phoneInputClearVariants,
  phoneInputCountrySelectVariants,
  phoneInputFieldVariants,
  phoneInputVariants,
  validatePhoneNumber,
} from "@/components/phone-input";

export type {
  CountryCode,
  CountryOption,
  PhoneFieldCountryFlagProps,
  PhoneFormat,
  PhoneInputClearProps,
  PhoneInputCountrySelectProps,
  PhoneInputEmits,
  PhoneInputFieldProps,
  PhoneInputProps,
  PhoneInputVariant,
  PhoneValidationError,
  PhoneValidationResult,
  PhoneValidationState,
} from "@/components/phone-input";
```

## Examples

### Allowed countries

Filter `buildCountryOptions` and pass the result to `countries`. Pass your locale to the function, because `locale` does not rename a list that you supply.

::component-preview
---

name: phone-input/countries
customize: true
align: center
replay: true
---

::

### Input only

Leave out `PhoneInputCountrySelect` to show only the field. Set the country with `defaultCountry` or `v-model:country`. While `autoDetectCountry` is on, a number that starts with `+` or `00` still changes the country. Set it to `false` to lock the country.

::component-preview
---

name: phone-input/input-only
customize: true
align: center
replay: true
---

::

### Variants

Show a success, warning or danger state. Set `disabled` to turn off every part.

::component-preview
---

name: phone-input/variants
customize: true
align: center
replay: true
---

::

### Validation

Pick the variant from `getPhoneValidationState`.

::component-preview
---

name: phone-input/validation
customize: true
align: center
replay: true
---

::

### Formats

The field applies `format` when it loses focus, and when the country or the format changes.

::component-preview
---

name: phone-input/format
customize: true
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the country list, the flag and the clear button change at once.

::component-preview
---

name: phone-input/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

Give the field a name with a `<label>` or `aria-label`. A placeholder is not a name.

### Keyboard Interactions

It follows the [WAI-ARIA pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).

| Key                       | Description                                      |
| :------------------------ | :----------------------------------------------- |
| `Enter` / `Space`         | On the country button, opens or closes the list. |
| `Arrow Down` / `Arrow Up` | Moves through the countries.                     |
| `Enter`                   | In the list, selects the highlighted country.    |
| `Escape`                  | Closes the list and returns focus to the button. |
| `Tab` / `Shift` + `Tab`   | Moves between the button, field and clear.       |

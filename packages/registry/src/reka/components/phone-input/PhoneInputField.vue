<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { parseIncompletePhoneNumber } from "libphonenumber-js";
import { useTemplateRef, watch } from "vue";

import { usePhoneInputContext } from "./context";
import type { PhoneInputFieldProps } from "./types";
import {
  detectCountryFromPhoneInput,
  digitIndexes,
  formatPhoneInputAsYouType,
  formatPhoneNumber,
  parsePhone,
} from "./utils";
import { phoneInputFieldVariants } from "./variants";

defineOptions({ inheritAttrs: false });

const props = defineProps<PhoneInputFieldProps>();

const inputRef = useTemplateRef("input");
const {
  props: root,
  value,
  country,
  countries,
  dataAttributes,
  onCountryChange,
} = usePhoneInputContext();

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  let raw = target.value;
  let caret = target.selectionStart ?? raw.length;
  const isAtEnd = caret === raw.length;

  // The formatter puts a deleted "(" or space back, so delete the digit before it too.
  if (
    (event as InputEvent).inputType === "deleteContentBackward" &&
    parseIncompletePhoneNumber(raw) === parseIncompletePhoneNumber(value.value ?? "")
  ) {
    const index = digitIndexes(raw.slice(0, caret)).at(-1);
    if (index !== undefined) {
      raw = raw.slice(0, index) + raw.slice(index + 1);
      caret = index;
    }
  }

  if (root.autoDetectCountry) {
    const detected = detectCountryFromPhoneInput(raw, countries.value);
    if (detected && detected !== country.value) onCountryChange(detected);
  }

  const formatted = formatPhoneInputAsYouType(raw, country.value);
  value.value = formatted || undefined;
  // Vue does not touch the input when the value stays the same, as after a typed letter.
  target.value = formatted;

  if (isAtEnd) return;
  // Count from the end, because the formatter can add or drop characters before the caret.
  const digitsAfter = digitIndexes(raw.slice(caret)).length;
  const digits = digitIndexes(formatted);
  const position = digitsAfter ? (digits.at(-digitsAfter) ?? 0) : (digits.at(-1) ?? -1) + 1;
  target.setSelectionRange(position, position);
}

function applyFormat() {
  const parsed = parsePhone(value.value ?? "", country.value);
  // Leave a half-typed number as it is.
  if (!parsed?.isPossible()) return;
  const formatted = formatPhoneNumber(parsed, country.value, root.format);
  if (formatted) value.value = formatted;
}

watch([country, () => root.format], () => {
  // Typing can change the country. Do not reformat under the caret.
  if (document.activeElement !== inputRef.value) applyFormat();
});
</script>

<template>
  <!-- Attributes on the field win over the root's, so `v-bind` comes after them. -->
  <input
    ref="input"
    type="tel"
    :placeholder="root.placeholder"
    :name="root.name"
    :required="root.required"
    :autocomplete="root.autocomplete"
    :aria-invalid="root.variant === 'danger' || undefined"
    v-bind="{ ...$attrs, ...dataAttributes }"
    :disabled="root.disabled || props.disabled"
    :value="value ?? ''"
    data-slot="phone-input-field"
    dir="ltr"
    :class="cn(phoneInputFieldVariants({ variant: root.variant }), props.class)"
    @input="handleInput"
    @blur="applyFormat"
  />
</template>

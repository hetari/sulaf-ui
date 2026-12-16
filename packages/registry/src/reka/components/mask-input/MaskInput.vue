<script setup lang="ts">
import { Input } from "@sulaf/ui/components/ui/input";
import { useVModel } from "@vueuse/core";
import { computed } from "vue";

import { DEFAULT_CURRENCY, DEFAULT_LOCALE } from "./currency";
import type { MaskInputEmits, MaskInputProps } from "./types";
import { useMaskInput } from "./useMaskInput";

const props = withDefaults(defineProps<MaskInputProps>(), {
  currency: DEFAULT_CURRENCY,
  locale: DEFAULT_LOCALE,
  validationMode: "onChange",
});
const emit = defineEmits<MaskInputEmits>();

const model = useVModel(props, "modelValue", emit, {
  passive: true,
  defaultValue: props.defaultValue ?? "",
});
const value = computed({
  get: () => model.value ?? "",
  set: (next) => (model.value = next),
});

const {
  displayValue,
  placeholderValue,
  maxLength,
  inputMode,
  onInput,
  onFocus,
  onBlur,
  onCompositionstart,
  onCompositionend,
  onBeforeinput,
  onPaste,
  onKeydown,
} = useMaskInput({
  value,
  mask: () => props.mask,
  currency: () => props.currency,
  locale: () => props.locale,
  placeholder: () => props.placeholder,
  maskPlaceholder: () => props.maskPlaceholder,
  inputmode: () => props.inputmode,
  maxlength: () => props.maxlength,
  min: () => props.min,
  max: () => props.max,
  validationMode: () => props.validationMode,
  withoutMask: () => props.withoutMask,
  disabled: () => props.disabled,
  readonly: () => props.readonly,
  onValueChange: (masked, unmasked) => emit("valueChange", masked, unmasked),
  onValidate: (isValid, unmasked) => emit("validate", isValid, unmasked),
});
</script>

<template>
  <Input
    data-slot="mask-input"
    :model-value="displayValue"
    :placeholder="placeholderValue"
    :inputmode="inputMode"
    :maxlength="maxLength"
    :min="min"
    :max="max"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    :aria-invalid="invalid || undefined"
    :data-invalid="invalid || undefined"
    :data-disabled="disabled || undefined"
    :data-readonly="readonly || undefined"
    :data-required="required || undefined"
    :class="props.class"
    @input.capture="onInput"
    @focus="onFocus"
    @blur="onBlur"
    @compositionstart="onCompositionstart"
    @compositionend="onCompositionend"
    @beforeinput="onBeforeinput"
    @paste="onPaste"
    @keydown="onKeydown"
  />
</template>

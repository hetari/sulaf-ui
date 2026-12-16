import { computed, shallowRef, toValue, watch } from "vue";
import type { MaybeRefOrGetter, Ref } from "vue";

import { getCurrencyCaretPosition, getPatternCaretPosition } from "./caret";
import type { MaskContext } from "./context";
import {
  countChar,
  getAltDecimalSeparator,
  getCachedCurrencySymbols,
  getCurrencyContentBounds,
  isCurrencyMask,
  stripCurrencySymbol,
  unmaskCurrencyValue,
} from "./currency";
import { applyMask, getUnmaskedValue } from "./mask";
import { MASK_PATTERNS } from "./patterns";
import { CURRENCY_PERCENTAGE_SYMBOLS, HASH, NON_DIGITS, NUMERIC_MASK_KEYS } from "./regexp";
import {
  countSlashes,
  isSlashBoundaryLength,
  isSlashDateMask,
  normalizeSlashDateInput,
} from "./slash-date";
import type { MaskPattern, MaskPatternKey, ValidationMode } from "./types";
import { useMaskKeyboard } from "./useMaskKeyboard";

export interface UseMaskInputOptions {
  /** The masked text. */
  value: Ref<string>;
  mask: MaybeRefOrGetter<MaskPatternKey | MaskPattern | undefined>;
  currency: MaybeRefOrGetter<string | undefined>;
  locale: MaybeRefOrGetter<string | undefined>;
  placeholder?: MaybeRefOrGetter<string | undefined>;
  maskPlaceholder?: MaybeRefOrGetter<string | undefined>;
  inputmode?: MaybeRefOrGetter<string | undefined>;
  maxlength?: MaybeRefOrGetter<number | undefined>;
  min?: MaybeRefOrGetter<number | string | undefined>;
  max?: MaybeRefOrGetter<number | string | undefined>;
  validationMode?: MaybeRefOrGetter<ValidationMode | undefined>;
  withoutMask?: MaybeRefOrGetter<boolean | undefined>;
  disabled?: MaybeRefOrGetter<boolean | undefined>;
  readonly?: MaybeRefOrGetter<boolean | undefined>;
  onValueChange?: (masked: string, unmasked: string) => void;
  onValidate?: (isValid: boolean, unmasked: string) => void;
}

const toNumber = (value: number | string | undefined) =>
  typeof value === "string" ? Number.parseFloat(value) : value;

/** The state and the event handlers of a masked `<input>`. */
export function useMaskInput(options: UseMaskInputOptions) {
  const { value } = options;
  const focused = shallowRef(false);
  const composing = shallowRef(false);
  const touched = shallowRef(false);
  const trailingSlash = shallowRef<string | null>(null);

  const mask = computed(() => toValue(options.mask));
  const maskPattern = computed(() => {
    const current = mask.value;
    return typeof current === "string" ? MASK_PATTERNS[current] : current;
  });
  const transformOpts = computed(() => ({
    currency: toValue(options.currency),
    locale: toValue(options.locale),
  }));

  const isPlain = () => Boolean(toValue(options.withoutMask)) || !maskPattern.value;
  const isLocked = () => Boolean(toValue(options.disabled) || toValue(options.readonly));

  const unmaskedValue = computed(() =>
    isPlain() || !value.value || !maskPattern.value
      ? ""
      : getUnmaskedValue({
          value: value.value,
          transform: maskPattern.value.transform,
          ...transformOpts.value,
        }),
  );

  // Forget the trailing slash when the digits change, or the mask is not a date.
  watch(
    [unmaskedValue, mask],
    ([unmasked, current]) => {
      if (
        trailingSlash.value !== null &&
        (!isSlashDateMask(current) || unmasked !== trailingSlash.value)
      ) {
        trailingSlash.value = null;
      }
    },
    { flush: "sync" },
  );

  /** The text shown in the input. */
  const displayValue = computed(() => {
    const pattern = maskPattern.value;
    if (isPlain() || !pattern || !value.value) return value.value;

    const masked = applyMask({
      value: unmaskedValue.value,
      pattern: pattern.pattern,
      ...transformOpts.value,
      mask: mask.value,
    });
    const current = mask.value;
    if (
      isSlashDateMask(current) &&
      isSlashBoundaryLength(unmaskedValue.value.length, current) &&
      (value.value.endsWith("/") || trailingSlash.value === unmaskedValue.value)
    ) {
      return `${masked}/`;
    }
    return masked;
  });

  const placeholderValue = computed(() => {
    const placeholder = toValue(options.placeholder);
    const hint = toValue(options.maskPlaceholder);
    if (toValue(options.withoutMask) || !hint) return placeholder;
    return focused.value ? hint : placeholder;
  });

  const tokenCount = computed(() => {
    const pattern = maskPattern.value?.pattern;
    if (pattern === undefined || CURRENCY_PERCENTAGE_SYMBOLS.test(pattern)) return undefined;
    return pattern.match(HASH)?.length ?? 0;
  });

  const maxLength = computed(() =>
    !isPlain() && tokenCount.value ? maskPattern.value?.pattern.length : toValue(options.maxlength),
  );

  const inputMode = computed(() => {
    const custom = toValue(options.inputmode);
    if (custom) return custom;
    const current = mask.value;
    if (!maskPattern.value || typeof current !== "string") return undefined;
    if (current === "currency" || current === "percentage" || current === "ipv4") return "decimal";
    return NUMERIC_MASK_KEYS.test(current) ? "numeric" : undefined;
  });

  // --- Validation

  function shouldValidate(trigger: "change" | "blur") {
    if (!options.onValidate || !maskPattern.value?.validate) return false;

    switch (toValue(options.validationMode) ?? "onChange") {
      case "onBlur":
        return trigger === "blur";
      case "onSubmit":
        return false;
      case "onTouched":
        return touched.value ? trigger === "change" : trigger === "blur";
      case "all":
        return true;
      default:
        return trigger === "change";
    }
  }

  function validate(unmasked: string) {
    const check = maskPattern.value?.validate;
    if (!options.onValidate || !check) return;
    options.onValidate(
      check(unmasked, { min: toNumber(toValue(options.min)), max: toNumber(toValue(options.max)) }),
      unmasked,
    );
  }

  /** Plain text has no rule to break, so it is always valid. */
  function report(unmasked: string) {
    if (isPlain()) options.onValidate?.(true, unmasked);
    else validate(unmasked);
  }

  function commit(masked: string, unmasked: string) {
    value.value = masked;
    if (shouldValidate("change")) report(unmasked);
    options.onValueChange?.(masked, unmasked);
  }

  const context: MaskContext = {
    mask,
    maskPattern,
    transformOpts,
    value,
    tokenCount,
    trailingSlash,
    composing,
    isPlain,
    isLocked,
    commit,
  };

  // --- Handlers

  /** `input` event. Add it with the `capture` modifier, so the text is masked before `v-model` reads it. */
  function onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value;
    if (composing.value) return;

    const pattern = maskPattern.value;
    if (isPlain() || !pattern) {
      commit(inputValue, inputValue);
      return;
    }

    const current = mask.value;
    const opts = transformOpts.value;
    let unmasked: string;
    let hasTrailingSlash = false;
    let caretSourceValue = inputValue;
    const cursor = input.selectionStart ?? inputValue.length;

    if (isSlashDateMask(current)) {
      const insertedText = (event as InputEvent).data ?? undefined;
      const isSlashInserted =
        Boolean(insertedText?.includes("/")) ||
        countSlashes(inputValue) > countSlashes(displayValue.value);
      const normalized = normalizeSlashDateInput({
        value: inputValue,
        mask: current,
        padSingleDigit: isSlashInserted && cursor === inputValue.length,
      });
      unmasked = normalized.unmasked;
      hasTrailingSlash = normalized.hasTrailingSlash;
    } else if (pattern === MASK_PATTERNS.currency && displayValue.value) {
      const { currency: symbol, decimal } = getCachedCurrencySymbols(opts);
      const altDecimal = getAltDecimalSeparator(decimal);

      // Typing the other separator (`.` for `,`) at the end means the decimal separator.
      if (
        altDecimal &&
        !stripCurrencySymbol(inputValue, symbol).includes(decimal) &&
        cursor > 0 &&
        inputValue[cursor - 1] === altDecimal
      ) {
        const insertedText = (event as InputEvent).data ?? undefined;
        const isAltDecimalInserted =
          insertedText === altDecimal ||
          countChar(inputValue, altDecimal) > countChar(displayValue.value, altDecimal);
        const afterAltDigits = inputValue.slice(cursor).replace(NON_DIGITS, "");

        if (isAltDecimalInserted && afterAltDigits.length <= 2) {
          caretSourceValue = inputValue.slice(0, cursor - 1) + decimal + inputValue.slice(cursor);
        }
      }

      unmasked = unmaskCurrencyValue(caretSourceValue, opts, false);
    } else {
      unmasked = getUnmaskedValue({ value: inputValue, transform: pattern.transform, ...opts });
    }

    const masked = applyMask({
      value: unmasked,
      pattern: pattern.pattern,
      ...opts,
      mask: current,
    });
    const newValue = hasTrailingSlash ? `${masked}/` : masked;

    if (newValue !== inputValue) {
      const oldCursorPosition = input.selectionStart ?? 0;
      input.value = newValue;

      const currentUnmasked = getUnmaskedValue({
        value: newValue,
        transform: pattern.transform,
        ...opts,
      });

      let caret: number;
      if (CURRENCY_PERCENTAGE_SYMBOLS.test(pattern.pattern)) {
        caret = getCurrencyCaretPosition({
          newValue,
          mask: current,
          transformOpts: opts,
          oldCursorPosition,
          oldValue: caretSourceValue,
        });
      } else {
        caret = getPatternCaretPosition({
          newValue,
          maskPattern: pattern,
          currentUnmasked,
          transformOpts: opts,
          oldCursorPosition,
          oldValue: inputValue,
        });
        if (hasTrailingSlash && oldCursorPosition >= inputValue.length) caret = newValue.length;
      }

      if (isCurrencyMask(current)) {
        const { start, end } = getCurrencyContentBounds(newValue, opts);
        caret = Math.max(start, Math.min(end, caret));
      } else if (pattern.pattern.includes("%")) {
        caret = Math.max(0, Math.min(newValue.length - 1, caret));
      }

      caret = Math.min(caret, newValue.length);
      input.setSelectionRange(caret, caret);
    }

    trailingSlash.value = hasTrailingSlash ? unmasked : null;
    commit(newValue, unmasked);
  }

  function onFocus() {
    focused.value = true;
  }

  function onBlur(event: FocusEvent) {
    focused.value = false;
    // Read before `touched` changes, so `onTouched` validates on the first blur.
    const validates = shouldValidate("blur");
    touched.value = true;

    if (!validates) return;
    const text = (event.target as HTMLInputElement).value;
    const pattern = maskPattern.value;
    report(
      pattern && !isPlain()
        ? getUnmaskedValue({ value: text, transform: pattern.transform, ...transformOpts.value })
        : text,
    );
  }

  function onCompositionstart() {
    composing.value = true;
  }

  /** The text is final when an IME ends its composition. */
  function onCompositionend(event: CompositionEvent) {
    composing.value = false;

    const input = event.target as HTMLInputElement;
    const inputValue = input.value;
    const pattern = maskPattern.value;

    if (isPlain() || !pattern) {
      commit(inputValue, inputValue);
      return;
    }

    const current = mask.value;
    let unmasked: string;
    let hasTrailingSlash = false;

    if (isSlashDateMask(current)) {
      const normalized = normalizeSlashDateInput({
        value: inputValue,
        mask: current,
        padSingleDigit:
          (input.selectionStart ?? inputValue.length) === inputValue.length &&
          event.data.includes("/"),
      });
      unmasked = normalized.unmasked;
      hasTrailingSlash = normalized.hasTrailingSlash;
    } else {
      unmasked = getUnmaskedValue({
        value: inputValue,
        transform: pattern.transform,
        ...transformOpts.value,
      });
    }

    const masked = applyMask({
      value: unmasked,
      pattern: pattern.pattern,
      ...transformOpts.value,
      mask: current,
    });
    const newValue = hasTrailingSlash ? `${masked}/` : masked;

    if (newValue !== inputValue) input.value = newValue;
    trailingSlash.value = hasTrailingSlash ? unmasked : null;
    commit(newValue, unmasked);
  }

  const keyboard = useMaskKeyboard(context);

  return {
    displayValue,
    placeholderValue,
    maxLength,
    inputMode,
    onInput,
    onFocus,
    onBlur,
    onCompositionstart,
    onCompositionend,
    ...keyboard,
  };
}

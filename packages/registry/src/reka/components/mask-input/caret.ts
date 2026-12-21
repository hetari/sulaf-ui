import { getCachedCurrencySymbols, getCurrencyContentBounds, isCurrencyMask } from "./currency";
import { getUnmaskedValue } from "./mask";
import { DIGIT, NON_DIGITS } from "./regexp";
import type { MaskPattern, MaskPatternKey, TransformOptions } from "./types";

/** How many unmasked characters are before `caret`. */
export function toUnmaskedIndex(opts: { masked: string; pattern: string; caret: number }): number {
  const { masked, pattern, caret } = opts;

  let index = 0;
  for (let i = 0; i < caret && i < masked.length && i < pattern.length; i++) {
    if (pattern[i] === "#") index++;
  }
  return index;
}

/** The caret position after the `unmaskedIndex`-th unmasked character. */
export function fromUnmaskedIndex(opts: {
  masked: string;
  pattern: string;
  unmaskedIndex: number;
}): number {
  const { masked, pattern, unmaskedIndex } = opts;

  if (unmaskedIndex <= 0) {
    for (let i = 0; i < masked.length && i < pattern.length; i++) {
      if (pattern[i] === "#") return i;
    }
    return 0;
  }

  let seen = 0;
  for (let i = 0; i < masked.length && i < pattern.length; i++) {
    if (pattern[i] === "#") {
      seen++;
      if (seen === unmaskedIndex) return i + 1;
    }
  }
  return masked.length;
}

/** Caret for a currency or percentage value: it keeps its place among the digits. */
export function getCurrencyCaretPosition(opts: {
  newValue: string;
  mask: MaskPatternKey | MaskPattern | undefined;
  transformOpts: TransformOptions;
  oldCursorPosition?: number;
  oldValue?: string;
}): number {
  const { newValue, mask, transformOpts, oldCursorPosition, oldValue } = opts;
  if (!newValue) return 0;

  const isCurrency = isCurrencyMask(mask);
  const bounds = isCurrency
    ? getCurrencyContentBounds(newValue, transformOpts)
    : { start: 0, end: newValue.length };
  const { decimal: decimalSeparator } = getCachedCurrencySymbols(transformOpts);

  if (oldCursorPosition !== undefined && oldValue && oldCursorPosition < oldValue.length) {
    const beforeCursor = oldValue.slice(0, oldCursorPosition);
    const digitsBeforeCursor = beforeCursor.replace(NON_DIGITS, "").length;
    const endsWithDecimal = isCurrency && beforeCursor.endsWith(decimalSeparator);

    if (digitsBeforeCursor === 0) {
      if (endsWithDecimal) {
        const decimalIndex = newValue.indexOf(decimalSeparator);
        if (decimalIndex !== -1) return decimalIndex + 1;
      }
      return bounds.start;
    }

    let digitCount = 0;
    for (let i = 0; i < newValue.length; i++) {
      if (DIGIT.test(newValue[i] ?? "")) {
        digitCount++;
        if (digitCount === digitsBeforeCursor) {
          return endsWithDecimal && newValue[i + 1] === decimalSeparator ? i + 2 : i + 1;
        }
      }
    }
  }

  return isCurrency ? bounds.end : newValue.length;
}

/** Caret for a pattern value: it stays with the same unmasked character. */
export function getPatternCaretPosition(opts: {
  newValue: string;
  maskPattern: MaskPattern;
  currentUnmasked: string;
  transformOpts: TransformOptions;
  oldCursorPosition?: number;
  oldValue?: string;
}): number {
  const { newValue, maskPattern, currentUnmasked, transformOpts, oldCursorPosition, oldValue } =
    opts;

  if (oldCursorPosition !== undefined && oldValue && oldCursorPosition < oldValue.length) {
    const oldUnmaskedIndex = getUnmaskedValue({
      value: oldValue.slice(0, oldCursorPosition),
      transform: maskPattern.transform,
      ...transformOpts,
    }).length;

    return fromUnmaskedIndex({
      masked: newValue,
      pattern: maskPattern.pattern,
      unmaskedIndex: Math.min(oldUnmaskedIndex, currentUnmasked.length),
    });
  }

  return fromUnmaskedIndex({
    masked: newValue,
    pattern: maskPattern.pattern,
    unmaskedIndex: currentUnmasked.length,
  });
}

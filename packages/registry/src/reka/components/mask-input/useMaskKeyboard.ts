import { fromUnmaskedIndex, toUnmaskedIndex } from "./caret";
import type { MaskContext } from "./context";
import {
  getCachedCurrencySymbols,
  getCurrencyContentBounds,
  isCurrencyAtEnd,
  isCurrencyMask,
  normalizeCurrencyPaste,
  unmaskCurrencyValue,
} from "./currency";
import { applyMask, getUnmaskedValue } from "./mask";
import { MASK_PATTERNS } from "./patterns";
import { TRAILING_SYMBOL } from "./regexp";
import { isSlashDateMask, normalizeSlashDateInput } from "./slash-date";

/** Paste, overwrite and delete keys. They edit the unmasked value, then mask it again. */
export function useMaskKeyboard(ctx: MaskContext) {
  const { maskPattern, transformOpts, trailingSlash } = ctx;

  const unmask = (value: string) => {
    const pattern = maskPattern.value;
    return pattern
      ? getUnmaskedValue({ value, transform: pattern.transform, ...transformOpts.value })
      : value;
  };

  const mask = (unmasked: string) => {
    const pattern = maskPattern.value;
    return pattern
      ? applyMask({
          value: unmasked,
          pattern: pattern.pattern,
          ...transformOpts.value,
          mask: ctx.mask.value,
        })
      : unmasked;
  };

  /** A key or paste that changes text is blocked while composing or locked. */
  function isBlocked(event?: KeyboardEvent) {
    return (
      ctx.isLocked() ||
      ctx.composing.value ||
      Boolean(event && (event.ctrlKey || event.metaKey || event.altKey))
    );
  }

  /** Types `char` over the character after the caret, when the mask is full. */
  function overwrite(input: HTMLInputElement, char: string) {
    const pattern = maskPattern.value;
    const { tokenCount } = ctx;
    if (ctx.isPlain() || !pattern || !tokenCount.value || ctx.mask.value === "ipv4") return false;
    if (isBlocked() || char.length !== 1) return false;

    const caret = input.selectionStart ?? 0;
    if (caret !== input.selectionEnd) return false;

    const currentUnmasked = unmask(input.value);
    const unmaskedIndex = toUnmaskedIndex({ masked: input.value, pattern: pattern.pattern, caret });
    if (currentUnmasked.length < tokenCount.value || unmaskedIndex >= tokenCount.value)
      return false;

    const nextUnmasked = unmask(
      currentUnmasked.slice(0, unmaskedIndex) + char + currentUnmasked.slice(unmaskedIndex + 1),
    );
    if (nextUnmasked.length < tokenCount.value) return false;

    const nextMasked = mask(nextUnmasked);
    const nextCaret = fromUnmaskedIndex({
      masked: nextMasked,
      pattern: pattern.pattern,
      unmaskedIndex: unmaskedIndex + 1,
    });

    input.value = nextMasked;
    input.setSelectionRange(nextCaret, nextCaret);
    ctx.commit(nextMasked, nextUnmasked);
    return true;
  }

  function onBeforeinput(event: InputEvent) {
    if (event.data && overwrite(event.target as HTMLInputElement, event.data)) {
      event.preventDefault();
    }
  }

  function onPaste(event: ClipboardEvent) {
    const pattern = maskPattern.value;
    const current = ctx.mask.value;
    if (ctx.isPlain() || !pattern || current === "ipv4" || ctx.isLocked()) return;

    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;

    const pastedData = event.clipboardData?.getData("text");
    if (!pastedData) return;
    event.preventDefault();

    const selectionStart = input.selectionStart ?? 0;
    const beforeSelection = input.value.slice(0, selectionStart);
    const afterSelection = input.value.slice(input.selectionEnd ?? 0);
    const newInputValue = beforeSelection + pastedData + afterSelection;

    let unmasked: string;
    let hasTrailingSlash = false;

    if (isSlashDateMask(current)) {
      const normalized = normalizeSlashDateInput({
        value: newInputValue,
        mask: current,
        padSingleDigit: afterSelection === "" && pastedData.includes("/"),
      });
      unmasked = normalized.unmasked;
      hasTrailingSlash = normalized.hasTrailingSlash;
    } else if (pattern === MASK_PATTERNS.currency) {
      unmasked = unmaskCurrencyValue(
        normalizeCurrencyPaste({
          pastedData,
          beforeSelection,
          afterSelection,
          transformOpts: transformOpts.value,
        }),
        transformOpts.value,
        false,
      );
    } else {
      unmasked = unmask(newInputValue);
    }

    const masked = mask(unmasked);
    const newMasked = hasTrailingSlash ? `${masked}/` : masked;
    input.value = newMasked;

    let caret = newMasked.length;
    if (isCurrencyMask(current)) {
      const trailingIndex = isCurrencyAtEnd(transformOpts.value)
        ? newMasked.search(TRAILING_SYMBOL)
        : -1;
      caret = trailingIndex >= 0 ? trailingIndex : newMasked.length;
    } else if (pattern.pattern.includes("%")) {
      caret = Math.max(0, newMasked.length - 1);
    } else if (!hasTrailingSlash) {
      // Put the caret after the last digit that fits the pattern.
      caret = 0;
      let count = 0;
      for (let i = 0; i < pattern.pattern.length && i < newMasked.length; i++) {
        if (pattern.pattern[i] === "#") {
          count++;
          if (count <= unmasked.length) caret = i + 1;
        }
      }
    }
    input.setSelectionRange(caret, caret);

    trailingSlash.value = hasTrailingSlash ? unmasked : null;
    ctx.commit(newMasked, unmasked);
  }

  /** Backspace and Delete in a currency value skip the group separators. */
  function moveOverSeparator(event: KeyboardEvent, input: HTMLInputElement, direction: -1 | 1) {
    const text = input.value;
    const caret = input.selectionStart ?? 0;
    if (isBlocked(event) || caret !== input.selectionEnd || !text) return;

    const { group } = getCachedCurrencySymbols(transformOpts.value);
    const { start, end } = getCurrencyContentBounds(text, transformOpts.value);

    let next = direction === -1 ? Math.min(caret, end) : Math.max(caret, start);
    if (direction === -1) {
      while (next > start && text[next - 1] === group) next--;
      if (next <= start) return event.preventDefault();
    } else {
      while (next < end && text[next] === group) next++;
      if (next >= end) return event.preventDefault();
    }

    if (next !== caret) input.setSelectionRange(next, next);
  }

  function onBackspace(event: KeyboardEvent, input: HTMLInputElement) {
    const pattern = maskPattern.value;
    if (!pattern) return;

    if (isCurrencyMask(ctx.mask.value)) return moveOverSeparator(event, input, -1);

    const text = input.value;
    const caret = input.selectionStart ?? 0;

    if (ctx.mask.value === "percentage" || pattern.pattern.includes("%")) {
      if (isBlocked(event) || caret !== input.selectionEnd || !text) return;

      // Step over the `%`, so Backspace deletes a digit.
      const percentIndex = text.indexOf("%");
      if (percentIndex === -1 || caret <= percentIndex) return;
      if (percentIndex === 0) return event.preventDefault();
      input.setSelectionRange(percentIndex, percentIndex);
      return;
    }

    if (isBlocked(event) || caret !== input.selectionEnd || caret === 0) return;
    if (!text[caret - 1]) return;

    // Delete the unmasked character before the caret, not a mask character.
    event.preventDefault();

    if (isSlashDateMask(ctx.mask.value) && text[caret - 1] === "/" && caret === text.length) {
      const nextMasked = text.slice(0, -1);
      input.value = nextMasked;
      input.setSelectionRange(caret - 1, caret - 1);
      trailingSlash.value = null;
      ctx.commit(nextMasked, unmask(nextMasked));
      return;
    }

    const unmaskedIndex = toUnmaskedIndex({ masked: text, pattern: pattern.pattern, caret });
    if (unmaskedIndex <= 0) return;

    const currentUnmasked = unmask(text);
    const nextUnmasked =
      currentUnmasked.slice(0, unmaskedIndex - 1) + currentUnmasked.slice(unmaskedIndex);
    const nextMasked = mask(nextUnmasked);
    const nextCaret = fromUnmaskedIndex({
      masked: nextMasked,
      pattern: pattern.pattern,
      unmaskedIndex: unmaskedIndex - 1,
    });

    input.value = nextMasked;
    input.setSelectionRange(nextCaret, nextCaret);
    trailingSlash.value = null;
    ctx.commit(nextMasked, nextUnmasked);
  }

  function onDelete(event: KeyboardEvent, input: HTMLInputElement) {
    const pattern = maskPattern.value;
    if (!pattern) return;

    if (isCurrencyMask(ctx.mask.value)) return moveOverSeparator(event, input, 1);

    const text = input.value;
    const caret = input.selectionStart ?? 0;

    if (ctx.mask.value === "percentage" || pattern.pattern.includes("%")) {
      if (isBlocked(event) || caret !== input.selectionEnd || !text) return;
      const percentIndex = text.indexOf("%");
      if (percentIndex !== -1 && caret >= percentIndex) event.preventDefault();
      return;
    }

    if (isBlocked(event) || caret !== input.selectionEnd || caret >= text.length) return;

    const charAtCursor = text[caret];
    if (!charAtCursor) return;
    event.preventDefault();

    const unmaskedIndex = toUnmaskedIndex({ masked: text, pattern: pattern.pattern, caret });
    const currentUnmasked = unmask(text);

    if (unmaskedIndex < currentUnmasked.length) {
      const nextUnmasked =
        currentUnmasked.slice(0, unmaskedIndex) + currentUnmasked.slice(unmaskedIndex + 1);
      const nextMasked = mask(nextUnmasked);
      const nextCaret = fromUnmaskedIndex({
        masked: nextMasked,
        pattern: pattern.pattern,
        unmaskedIndex,
      });

      input.value = nextMasked;
      input.setSelectionRange(nextCaret, nextCaret);
      trailingSlash.value = null;
      ctx.commit(nextMasked, nextUnmasked);
    } else if (
      isSlashDateMask(ctx.mask.value) &&
      charAtCursor === "/" &&
      caret === text.length - 1
    ) {
      const nextMasked = text.slice(0, -1);
      input.value = nextMasked;
      input.setSelectionRange(caret, caret);
      trailingSlash.value = null;
      ctx.commit(nextMasked, currentUnmasked);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    if (ctx.isPlain() || !maskPattern.value || ctx.mask.value === "ipv4") return;

    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;

    if (event.key.length === 1 && !(event.ctrlKey || event.metaKey || event.altKey)) {
      if (overwrite(input, event.key)) event.preventDefault();
    } else if (event.key === "Backspace") {
      onBackspace(event, input);
    } else if (event.key === "Delete") {
      onDelete(event, input);
    }
  }

  return { onBeforeinput, onPaste, onKeydown };
}

import { DEFAULT_CURRENCY, DEFAULT_LOCALE, applyCurrencyMask } from "./currency";
import { NON_DIGITS } from "./regexp";
import type { MaskPattern, MaskPatternKey, TransformOptions } from "./types";

export function applyPercentageMask(value: string): string {
  if (!value) return "";

  const [integerPart = "0", fractionalPart = ""] = value.split(".");
  const fraction = value.includes(".") ? `.${fractionalPart.slice(0, 2)}` : "";
  return `${integerPart}${fraction}%`;
}

/** Puts the unmasked `value` into the `pattern`. Each `#` takes one character. */
export function applyMask(opts: {
  value: string;
  pattern: string;
  currency?: string;
  locale?: string;
  mask?: MaskPatternKey | MaskPattern;
}): string {
  const { value, pattern, currency, locale, mask } = opts;

  if (pattern.includes("$") || pattern.includes("€") || mask === "currency") {
    return applyCurrencyMask({
      value,
      currency: currency ?? DEFAULT_CURRENCY,
      locale: locale ?? DEFAULT_LOCALE,
    });
  }

  if (pattern.includes("%")) return applyPercentageMask(value);

  // An IPv4 address has parts of different lengths, so the user types the dots.
  if (mask === "ipv4") return value;

  const maskedChars: string[] = [];
  let valueIndex = 0;

  for (let i = 0; i < pattern.length && valueIndex < value.length; i++) {
    const patternChar = pattern[i];
    const valueChar = value[valueIndex];

    if (patternChar === "#" && valueChar) {
      maskedChars.push(valueChar);
      valueIndex++;
    } else if (patternChar) {
      maskedChars.push(patternChar);
    }
  }

  return maskedChars.join("");
}

/** Takes the mask characters out of `value`. */
export function getUnmaskedValue(opts: {
  value: string;
  transform?: MaskPattern["transform"];
  currency?: string;
  locale?: string;
}): string {
  const { value, transform, currency, locale } = opts;
  return transform ? transform(value, { currency, locale }) : value.replace(NON_DIGITS, "");
}

export function getUnmaskedFromMask(
  value: string,
  pattern: MaskPattern,
  transformOpts: TransformOptions,
): string {
  return getUnmaskedValue({ value, transform: pattern.transform, ...transformOpts });
}

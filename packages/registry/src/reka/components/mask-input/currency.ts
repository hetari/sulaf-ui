import {
  CANONICAL_CURRENCY_DECIMAL,
  CURRENCY_AT_END,
  DIGIT_BEFORE_TRAILING_SYMBOL,
  LAST_DIGIT,
  LEADING_SYMBOL,
  NON_DIGITS,
  NON_DIGIT_DOT_COMMA,
  SEPARATOR_AFTER_SYMBOL,
  THOUSANDS,
  WHITESPACE,
} from "./regexp";
import type { MaskPattern, MaskPatternKey, TransformOptions } from "./types";

export const DEFAULT_CURRENCY = "USD";
export const DEFAULT_LOCALE = "en-US";

interface CurrencySymbols {
  currency: string;
  decimal: string;
  group: string;
}

const formattersCache = new Map<string, Intl.NumberFormat>();
const currencyAtEndCache = new Map<string, boolean>();
const currencySymbolsCache = new Map<string, CurrencySymbols>();

function getCachedFormatter(
  locale: string | undefined,
  opts: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const { currency, minimumFractionDigits = 0, maximumFractionDigits = 2 } = opts;
  const key = `${locale}|${currency}|${minimumFractionDigits}|${maximumFractionDigits}`;

  let formatter = formattersCache.get(key);
  if (!formatter) {
    try {
      // Latin digits, because the parsers read `0-9` only.
      formatter = new Intl.NumberFormat(locale, {
        style: "currency",
        ...opts,
        numberingSystem: "latn",
      });
    } catch {
      // An unknown currency or locale falls back to US dollars.
      formatter = new Intl.NumberFormat(DEFAULT_LOCALE, {
        ...opts,
        style: "currency",
        currency: DEFAULT_CURRENCY,
        numberingSystem: "latn",
      });
    }
    formattersCache.set(key, formatter);
  }
  return formatter;
}

export function getCachedCurrencySymbols({ locale, currency }: TransformOptions): CurrencySymbols {
  const key = `${locale}|${currency}`;
  const cached = currencySymbolsCache.get(key);
  if (cached) return cached;

  const symbols: CurrencySymbols = { currency: "$", decimal: ".", group: "," };
  const parts = getCachedFormatter(locale, {
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).formatToParts(1234.5);

  symbols.currency = parts.find((part) => part.type === "currency")?.value ?? symbols.currency;
  symbols.decimal = parts.find((part) => part.type === "decimal")?.value ?? symbols.decimal;
  symbols.group = parts.find((part) => part.type === "group")?.value ?? symbols.group;

  currencySymbolsCache.set(key, symbols);
  return symbols;
}

/** True when the locale puts the symbol after the number, such as `123 €`. */
export function isCurrencyAtEnd({ locale, currency }: TransformOptions): boolean {
  const key = `${locale}|${currency}`;
  const cached = currencyAtEndCache.get(key);
  if (cached !== undefined) return cached;

  const sample = getCachedFormatter(locale, {
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(123);
  const result = CURRENCY_AT_END.test(sample);
  currencyAtEndCache.set(key, result);
  return result;
}

export function isCurrencyMask(mask: MaskPatternKey | MaskPattern | undefined): boolean {
  if (mask === "currency") return true;
  return typeof mask === "object" && (mask.pattern.includes("$") || mask.pattern.includes("€"));
}

export function countChar(value: string, char: string): number {
  return value.split(char).length - 1;
}

export function getAltDecimalSeparator(decimalSeparator: string): string | null {
  if (decimalSeparator === ",") return ".";
  if (decimalSeparator === ".") return ",";
  return null;
}

export function stripCurrencySymbol(value: string, currencySymbol: string): string {
  return currencySymbol ? value.split(currencySymbol).join("") : value;
}

/** Turns pasted text such as `$1,234.5` into text that `unmaskCurrencyValue` reads. */
export function normalizeCurrencyPaste(opts: {
  pastedData: string;
  beforeSelection: string;
  afterSelection: string;
  transformOpts: TransformOptions;
}): string {
  const { pastedData, beforeSelection, afterSelection, transformOpts } = opts;
  const { currency: currencySymbol, decimal: decimalSeparator } =
    getCachedCurrencySymbols(transformOpts);
  const cleanedPaste = stripCurrencySymbol(pastedData, currencySymbol)
    .replace(SEPARATOR_AFTER_SYMBOL, "")
    .replace(NON_DIGIT_DOT_COMMA, "");

  const lastSepIndex = Math.max(cleanedPaste.lastIndexOf("."), cleanedPaste.lastIndexOf(","));
  if (lastSepIndex === -1) return beforeSelection + cleanedPaste + afterSelection;

  const lastSep = cleanedPaste[lastSepIndex] ?? "";
  const beforeLast = cleanedPaste.slice(0, lastSepIndex);
  const afterLast = cleanedPaste.slice(lastSepIndex + 1);
  const hasExistingDecimal =
    stripCurrencySymbol(beforeSelection, currencySymbol).includes(decimalSeparator) ||
    stripCurrencySymbol(afterSelection, currencySymbol).includes(decimalSeparator);
  const afterCombinedDigits = (afterLast + afterSelection).replace(NON_DIGITS, "");

  // A single last separator with up to two digits after it is the decimal separator.
  if (
    !hasExistingDecimal &&
    countChar(cleanedPaste, lastSep) === 1 &&
    afterLast.length <= 2 &&
    afterCombinedDigits.length <= 2
  ) {
    const integerDigits = beforeLast.replace(NON_DIGITS, "");
    return `${beforeSelection}${integerDigits}${decimalSeparator}${afterLast}${afterSelection}`;
  }

  return beforeSelection + cleanedPaste.replace(NON_DIGITS, "") + afterSelection;
}

/** The part of the text between the symbol and the number, such as `[1, 6]` in `$1,234`. */
export function getCurrencyContentBounds(
  value: string,
  transformOpts: TransformOptions,
): { start: number; end: number } {
  if (!value) return { start: 0, end: 0 };

  const { currency: symbol } = getCachedCurrencySymbols(transformOpts);
  let start = 0;
  let end = value.length;

  if (value.endsWith(symbol)) {
    end = value.length - symbol.length;
    while (end > 0 && WHITESPACE.test(value[end - 1] ?? "")) end--;
  }

  if (value.startsWith(symbol)) {
    start = symbol.length;
    while (start < end && WHITESPACE.test(value[start] ?? "")) start++;
    start = Math.min(start, end);
  }

  return { start, end };
}

/** Reads the text of a currency input as a number with a `.`, such as `1234.5`. */
export function unmaskCurrencyValue(
  value: string,
  opts: TransformOptions = {},
  allowCanonicalDecimal = true,
): string {
  const { currency = DEFAULT_CURRENCY, locale = DEFAULT_LOCALE } = opts;
  const { currency: currencySymbol, decimal: decimalSeparator } = getCachedCurrencySymbols({
    locale,
    currency,
  });

  const hasCurrencySymbol = Boolean(currencySymbol && value.includes(currencySymbol));
  const stripped = hasCurrencySymbol ? stripCurrencySymbol(value, currencySymbol) : value;

  const decimalIndex = stripped.indexOf(decimalSeparator);
  if (decimalIndex !== -1) {
    const beforeDecimal = stripped.slice(0, decimalIndex).replace(NON_DIGITS, "");
    const afterDecimal = stripped.slice(decimalIndex + 1).replace(NON_DIGITS, "");

    if (afterDecimal === "") return beforeDecimal ? `${beforeDecimal}.` : "";
    return `${beforeDecimal}.${afterDecimal.slice(0, 2)}`;
  }

  if (
    allowCanonicalDecimal &&
    !hasCurrencySymbol &&
    decimalSeparator !== "." &&
    CANONICAL_CURRENCY_DECIMAL.test(value)
  ) {
    return value;
  }

  return stripped.replace(NON_DIGITS, "");
}

/** Formats an unmasked number, such as `1234.5`, as `$1,234.50` for the locale. */
export function applyCurrencyMask(opts: {
  value: string;
  currency?: string;
  locale?: string;
}): string {
  const { value, currency = DEFAULT_CURRENCY, locale = DEFAULT_LOCALE } = opts;
  if (!value) return "";

  const {
    currency: currencySymbol,
    decimal: decimalSeparator,
    group: groupSeparator,
  } = getCachedCurrencySymbols({ locale, currency });

  // `value` is unmasked: its decimal separator is always `.`, whatever the locale.
  const [integerPart = "", fractionalPart = ""] = value.split(".");
  if (!integerPart && !fractionalPart) return "";

  const fracValue = fractionalPart.slice(0, 2);
  const num = Number(`${integerPart}.${fracValue}`);

  if (Number.isNaN(num)) {
    const cleanedDigits = value.replace(NON_DIGITS, "");
    return cleanedDigits ? `${currencySymbol}${cleanedDigits}` : "";
  }

  const hasExplicitDecimal = value.includes(".");

  try {
    const result = getCachedFormatter(locale, {
      currency,
      minimumFractionDigits: fracValue.length,
      maximumFractionDigits: 2,
    }).format(num);

    // Keep the decimal separator that the user just typed.
    if (hasExplicitDecimal && !fracValue) {
      return LEADING_SYMBOL.test(result)
        ? result.replace(LAST_DIGIT, `$1${decimalSeparator}`)
        : result.replace(DIGIT_BEFORE_TRAILING_SYMBOL, `$1${decimalSeparator}$2$3`);
    }

    return result;
  } catch {
    const formattedInt = integerPart.replace(THOUSANDS, groupSeparator);
    return `${currencySymbol}${formattedInt}${hasExplicitDecimal ? decimalSeparator + fracValue : ""}`;
  }
}

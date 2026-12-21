// Raw regular expressions are allowed in this folder (see `overrides` in oxlint.config.ts).

export const NON_DIGITS = /\D/g;
export const NON_ALPHANUMERIC = /[^A-Z0-9]/gi;
export const NON_NUMERIC_DOT = /[^0-9.]/g;
export const NON_DIGIT_DOT = /[^\d.]/g;
export const NON_DIGIT_DOT_COMMA = /[^\d.,]/g;
export const DIGIT = /\d/;
export const WHITESPACE = /\s/;

export const DIGITS_ONLY = /^\d+$/;
export const IPV4_SEGMENT = /^\d{1,3}$/;
export const HEX_12 = /^[A-F0-9]{12}$/;
export const CANADIAN_POSTAL_CODE = /^[A-Z]\d[A-Z]\d[A-Z]\d$/;

/** Used by `inputmode` and `maxlength`. */
export const NUMERIC_MASK_KEYS =
  /^(phone|zipCode|zipCodeExtended|ssn|ein|time|date|creditCard|creditCardCvc|creditCardExpiry|isbn)$/;
export const CURRENCY_PERCENTAGE_SYMBOLS = /[€$%]/;
export const HASH = /#/g;

// Currency
export const CURRENCY_VALUE = /^\d+(\.\d{1,2})?$/;
export const CANONICAL_CURRENCY_DECIMAL = /^(?:\d+\.\d{0,2}|\.\d{1,2})$/;
/** A symbol after the number, such as `123 €`. */
export const CURRENCY_AT_END = /\d\s*[^\d\s]+$/;
export const TRAILING_SYMBOL = /\s*[^\d\s]+$/;
export const LEADING_SYMBOL = /^[^\d\s]+/;
/** A separator that follows a symbol, such as the dot in `Rs.`. */
export const SEPARATOR_AFTER_SYMBOL = /(?<=[^\d\s.,])[.,]/g;
export const LAST_DIGIT = /(\d)$/;
export const DIGIT_BEFORE_TRAILING_SYMBOL = /(\d)(\s*)([^\d\s]+)$/;
export const THOUSANDS = /\B(?=(\d{3})+(?!\d))/g;

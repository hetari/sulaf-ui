import { unmaskCurrencyValue } from "./currency";
import {
  CANADIAN_POSTAL_CODE,
  CURRENCY_VALUE,
  DIGITS_ONLY,
  HEX_12,
  IPV4_SEGMENT,
  NON_ALPHANUMERIC,
  NON_DIGITS,
  NON_DIGIT_DOT,
  NON_NUMERIC_DOT,
} from "./regexp";
import type { MaskPattern, MaskPatternKey } from "./types";

const PAST_YEARS_LIMIT = 120;
const FUTURE_YEARS_LIMIT = 10;
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

const digitsOnly = (value: string) => value.replace(NON_DIGITS, "");
const alphanumericUpper = (value: string) => value.replace(NON_ALPHANUMERIC, "").toUpperCase();

/** A pattern of digits that is valid when it has `length` digits. */
function digitPattern(pattern: string, length: number): MaskPattern {
  return {
    pattern,
    transform: digitsOnly,
    validate: (value) => digitsOnly(value).length === length,
  };
}

function isValidDate(value: string) {
  const cleaned = digitsOnly(value);
  if (cleaned.length !== 8) return false;

  const month = Number.parseInt(cleaned.slice(0, 2), 10);
  const day = Number.parseInt(cleaned.slice(2, 4), 10);
  const year = Number.parseInt(cleaned.slice(4, 8), 10);

  const currentYear = new Date().getFullYear();
  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    year < currentYear - PAST_YEARS_LIMIT ||
    year > currentYear + FUTURE_YEARS_LIMIT
  ) {
    return false;
  }

  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const maxDays = month === 2 && isLeapYear ? 29 : (DAYS_IN_MONTH[month - 1] ?? 31);
  return day <= maxDays;
}

function isValidTime(value: string) {
  const cleaned = digitsOnly(value);
  if (cleaned.length !== 4) return false;

  const hours = Number.parseInt(cleaned.slice(0, 2), 10);
  const minutes = Number.parseInt(cleaned.slice(2, 4), 10);
  return hours <= 23 && minutes <= 59;
}

/** Luhn check. */
function isValidCardNumber(value: string) {
  const cleaned = digitsOnly(value);
  if (cleaned.length < 13 || cleaned.length > 19) return false;

  let sum = 0;
  for (const [index, char] of [...cleaned].reverse().entries()) {
    let digit = Number(char);
    if (index % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

function isValidCardExpiry(value: string) {
  const cleaned = digitsOnly(value);
  if (cleaned.length !== 4) return false;

  const month = Number.parseInt(cleaned.slice(0, 2), 10);
  const year = Number.parseInt(cleaned.slice(2, 4), 10);
  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentYear = now.getFullYear();
  const fullYear = year <= 75 ? 2000 + year : 1900 + year;

  if (fullYear < currentYear || (fullYear === currentYear && month < now.getMonth() + 1)) {
    return false;
  }
  return fullYear <= currentYear + 50;
}

/** Each part of the address is empty or from 0 to 255. Without dots, it is split in threes. */
function isValidIpv4(value: string) {
  if (value.includes(".")) {
    const segments = value.split(".");
    if (segments.length > 4) return false;

    return segments.every(
      (segment) =>
        segment === "" || (IPV4_SEGMENT.test(segment) && Number.parseInt(segment, 10) <= 255),
    );
  }

  if (!DIGITS_ONLY.test(value) || value.length > 12) return false;

  const chunks: string[] = [];
  for (let i = 0; i < value.length; i += 3) chunks.push(value.slice(i, i + 3));
  return chunks.length <= 4 && chunks.every((chunk) => Number.parseInt(chunk, 10) <= 255);
}

function transformPercentage(value: string) {
  const cleaned = value.replace(NON_DIGIT_DOT, "");
  const [integerPart = "", ...rest] = cleaned.split(".");

  if (rest.length === 0) return cleaned;
  return `${integerPart}.${rest.join("").slice(0, 2)}`;
}

export const MASK_PATTERNS: Record<MaskPatternKey, MaskPattern> = {
  phone: digitPattern("(###) ###-####", 10),
  ssn: digitPattern("###-##-####", 9),
  date: { pattern: "##/##/####", transform: digitsOnly, validate: isValidDate },
  time: { pattern: "##:##", transform: digitsOnly, validate: isValidTime },
  creditCard: {
    // Card numbers have up to 19 digits.
    pattern: "#### #### #### #### ###",
    transform: digitsOnly,
    validate: isValidCardNumber,
  },
  creditCardExpiry: { pattern: "##/##", transform: digitsOnly, validate: isValidCardExpiry },
  creditCardCvc: {
    pattern: "####",
    transform: digitsOnly,
    validate: (value) => [3, 4].includes(digitsOnly(value).length),
  },
  zipCode: digitPattern("#####", 5),
  zipCodeExtended: digitPattern("#####-####", 9),
  canadianPostalCode: {
    pattern: "### ###",
    transform: alphanumericUpper,
    validate: (value) => CANADIAN_POSTAL_CODE.test(value),
  },
  currency: {
    pattern: "$###,###.##",
    transform: (value, opts) => unmaskCurrencyValue(value, opts, true),
    validate: (value) => CURRENCY_VALUE.test(value) && Number.parseFloat(value) >= 0,
  },
  percentage: {
    pattern: "##.##%",
    transform: transformPercentage,
    validate: (value, opts = {}) => {
      const num = Number.parseFloat(value);
      return !Number.isNaN(num) && num >= (opts.min ?? 0) && num <= (opts.max ?? 100);
    },
  },
  licensePlate: {
    pattern: "###-###",
    transform: alphanumericUpper,
    validate: (value) => value.length === 6,
  },
  ipv4: {
    pattern: "###.###.###.###",
    transform: (value) => value.replace(NON_NUMERIC_DOT, ""),
    validate: isValidIpv4,
  },
  macAddress: {
    pattern: "##:##:##:##:##:##",
    transform: alphanumericUpper,
    validate: (value) => HEX_12.test(value),
  },
  isbn: digitPattern("###-#-###-#####-#", 13),
  ein: digitPattern("##-#######", 9),
  iban: {
    // An IBAN has up to 34 characters.
    pattern: "#### #### #### #### #### #### #### #### ##",
    transform: alphanumericUpper,
    validate: (value) => value.length >= 15 && value.length <= 34,
  },
};

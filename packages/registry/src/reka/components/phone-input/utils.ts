import {
  AsYouType,
  type CountryCode,
  type PhoneNumber,
  getCountries,
  getCountryCallingCode,
  parseIncompletePhoneNumber,
  parsePhoneNumberFromString,
} from "libphonenumber-js";

import type { CountryOption, PhoneFormat } from "./types";

/** The positions of the digits in a text. */
export function digitIndexes(value: string): number[] {
  return value.split("").flatMap((char, index) => (char >= "0" && char <= "9" ? [index] : []));
}

/** Keeps digits and a leading "+", and reads "00" as "+". */
function normalizePhoneInput(value: string): string {
  const digits = parseIncompletePhoneNumber(value);
  return digits.startsWith("00") ? `+${digits.slice(2)}` : digits;
}

/** Adds the missing "+" to a number typed with its calling code, such as 967771234567. */
export function normalizePhoneWithCountry(value: string, countryCode: CountryCode): string {
  const normalized = normalizePhoneInput(value);
  if (normalized.startsWith("+") || !normalized.startsWith(getCountryCallingCode(countryCode))) {
    return normalized;
  }

  // A national number can start with the calling code too, as 91... does in India.
  if (parsePhoneNumberFromString(normalized, countryCode)?.isValid()) {
    return normalized;
  }

  return parsePhoneNumberFromString(`+${normalized}`)?.isValid() ? `+${normalized}` : normalized;
}

export function parsePhone(value: string, countryCode: CountryCode): PhoneNumber | null {
  const normalized = normalizePhoneWithCountry(value, countryCode);
  return parsePhoneNumberFromString(normalized, countryCode) ?? null;
}

export function formatPhoneNumber(
  phone: PhoneNumber | null,
  countryCode: CountryCode,
  format: PhoneFormat,
): string | null {
  if (!phone) {
    return null;
  }

  switch (format) {
    case "e164":
      return phone.number;
    case "national":
      // The national form of a foreign number would drop its calling code.
      return phone.countryCallingCode === getCountryCallingCode(countryCode)
        ? phone.formatNational()
        : phone.formatInternational();
    case "international":
    default:
      return phone.formatInternational();
  }
}

/**
 * Reads the country from a number that starts with "+" or "00". A national number has no calling
 * code, so it never changes the country. Countries outside `countryOptions` are ignored.
 */
export function detectCountryFromPhoneInput(
  value: string,
  countryOptions?: Pick<CountryOption, "code">[],
): CountryCode | null {
  const normalized = normalizePhoneInput(value);
  if (!normalized.startsWith("+")) {
    return null;
  }

  const formatter = new AsYouType();
  formatter.input(normalized);
  const code = formatter.getCountry() ?? formatter.getNumber()?.country ?? null;
  if (countryOptions && !countryOptions.some((option) => option.code === code)) {
    return null;
  }

  return code;
}

export function formatPhoneInputAsYouType(raw: string, countryCode: CountryCode): string {
  const normalized = normalizePhoneInput(raw);
  return normalized ? new AsYouType(countryCode).input(normalized) : "";
}

export function buildCountryOptions(locale = "en"): CountryOption[] {
  const names = new Intl.DisplayNames([locale], { type: "region" });

  return getCountries()
    .map((code) => ({
      code,
      label: names.of(code) ?? code,
      callingCode: getCountryCallingCode(code),
    }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));
}

export function getFlagUnicode(countryCode: CountryCode): string {
  const codePoints = [...countryCode.toUpperCase()].map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

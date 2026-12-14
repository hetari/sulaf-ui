import { type CountryCode, ParseError, parsePhoneNumberWithError } from "libphonenumber-js";

export type PhoneValidationError =
  | "TOO_SHORT"
  | "TOO_LONG"
  | "INVALID_COUNTRY"
  | "INVALID_NUMBER"
  | "INVALID_FORMAT";

export type PhoneValidationResult =
  | {
      success: true;
    }
  | {
      success: false;
      error: PhoneValidationError;
    };

export type PhoneValidationState = "empty" | "valid" | PhoneValidationError;

const parseErrors: Record<string, PhoneValidationError> = {
  TOO_SHORT: "TOO_SHORT",
  TOO_LONG: "TOO_LONG",
  INVALID_COUNTRY: "INVALID_COUNTRY",
  NOT_A_NUMBER: "INVALID_FORMAT",
};

export function getPhoneValidationState(
  phone: string,
  country?: CountryCode,
): PhoneValidationState {
  if (!phone.trim()) {
    return "empty";
  }

  const result = validatePhoneNumber(phone, country);
  return result.success ? "valid" : result.error;
}

export function validatePhoneNumber(phone: string, country?: CountryCode): PhoneValidationResult {
  const trimmed = phone.trim();
  if (!trimmed) {
    return { success: true };
  }

  try {
    const parsed = parsePhoneNumberWithError(trimmed, country);
    return parsed.isValid() ? { success: true } : { success: false, error: "INVALID_NUMBER" };
  } catch (error) {
    const known = error instanceof ParseError ? parseErrors[error.message] : undefined;
    return { success: false, error: known ?? "INVALID_NUMBER" };
  }
}

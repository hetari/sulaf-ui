import type { CreditCardNetwork } from "./types";

/** A card number without the spaces and dashes people type between the digits. */
function compact(number: string) {
  return number.replaceAll(" ", "").replaceAll("-", "");
}

/** The network that issues numbers with these first digits. */
export function detectCardNetwork(number: string): CreditCardNetwork | undefined {
  const digits = compact(number);
  const two = Number(digits.slice(0, 2));
  const three = Number(digits.slice(0, 3));
  const four = Number(digits.slice(0, 4));

  if (digits.startsWith("4")) return "visa";
  if (two === 34 || two === 37) return "amex";
  if ((two >= 51 && two <= 55) || (four >= 2221 && four <= 2720)) return "mastercard";
  if (two === 65 || (three >= 644 && three <= 649) || four === 6011) return "discover";
  return undefined;
}

/**
 * The number in the groups printed on a card: 4-6-5 for American Express, or else fours.
 * It is always full length, so nothing moves while the user types.
 */
export function groupCardNumber(number: string, network?: CreditCardNetwork, masked = false) {
  const digits = compact(number);
  const hidden = masked ? Math.max(digits.length - 4, 0) : 0;
  const shown = ("•".repeat(hidden) + digits.slice(hidden)).padEnd(
    network === "amex" ? 15 : 16,
    "•",
  );

  if (network === "amex") return [shown.slice(0, 4), shown.slice(4, 10), shown.slice(10)];
  return Array.from({ length: Math.ceil(shown.length / 4) }, (_, index) =>
    shown.slice(index * 4, index * 4 + 4),
  );
}

import { NON_DIGITS } from "./regexp";
import type { MaskPattern, MaskPatternKey } from "./types";

export type SlashDateMask = "date" | "creditCardExpiry";

export function isSlashDateMask(
  mask: MaskPatternKey | MaskPattern | undefined,
): mask is SlashDateMask {
  return mask === "date" || mask === "creditCardExpiry";
}

/** True where the user can type a `/`: after the month, and after the day of a date. */
export function isSlashBoundaryLength(length: number, mask: SlashDateMask): boolean {
  return length === 2 || (mask === "date" && length === 4);
}

export function countSlashes(value: string): number {
  return value.split("/").length - 1;
}

/**
 * Reads text such as `1/5/2024` as digits. With `padSingleDigit`, a lone digit before a typed
 * `/` gets a zero in front: `1/` becomes `01`.
 */
export function normalizeSlashDateInput(opts: {
  value: string;
  mask: SlashDateMask;
  padSingleDigit: boolean;
}): { unmasked: string; hasTrailingSlash: boolean } {
  const { value, mask, padSingleDigit } = opts;
  const segments = value.split("/");
  let unmasked = "";

  for (const [index, segment] of segments.entries()) {
    const digits = segment.replace(NON_DIGITS, "");
    if (!digits) continue;

    const isFollowedBySlash = index < segments.length - 1;
    const isPadPosition = unmasked.length === 0 || (mask === "date" && unmasked.length === 2);

    unmasked +=
      padSingleDigit && isFollowedBySlash && isPadPosition && digits.length === 1 && digits !== "0"
        ? `0${digits}`
        : digits;
  }

  const lastSegmentDigits = (segments.at(-1) ?? "").replace(NON_DIGITS, "");
  const hasTrailingSlash =
    segments.length > 1 && lastSegmentDigits === "" && isSlashBoundaryLength(unmasked.length, mask);

  return { unmasked, hasTrailingSlash };
}

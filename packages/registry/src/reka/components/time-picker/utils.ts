import { Time } from "@internationalized/date";

import type {
  TimePickerHourCycle,
  TimePickerModelValue,
  TimePickerPeriodValue,
  TimePickerRangeValue,
  TimePickerValue,
} from "./types";

export type TimeParts = { hour: number; minute: number; second: number };

const isDigits = (text: string, min: number, max: number) =>
  text.length >= min && text.length <= max && [...text].every((char) => char >= "0" && char <= "9");

/** Reads `HH:mm` or `HH:mm:ss`. Returns `null` for anything else. */
export function parseTime(value: string | null | undefined): TimeParts | null {
  const [hour = "", minute = "", second = "00", ...rest] = (value ?? "").trim().split(":");
  if (
    rest.length > 0 ||
    !isDigits(hour, 1, 2) ||
    !isDigits(minute, 2, 2) ||
    !isDigits(second, 2, 2)
  ) {
    return null;
  }
  const time = { hour: Number(hour), minute: Number(minute), second: Number(second) };
  return time.hour > 23 || time.minute > 59 || time.second > 59 ? null : time;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function formatTime(time: TimeParts, showSeconds: boolean): TimePickerValue {
  const base = `${pad(time.hour)}:${pad(time.minute)}`;
  return showSeconds ? `${base}:${pad(time.second)}` : base;
}

export function toTime(value: TimePickerValue | undefined): Time | null {
  const parts = parseTime(value);
  return parts ? new Time(parts.hour, parts.minute, parts.second) : null;
}

export function fromTime(
  time: TimeParts | null | undefined,
  showSeconds: boolean,
): TimePickerValue {
  return time ? formatTime(time, showSeconds) : "";
}

/** True when the locale shows AM and PM. */
export function getIs12Hour(locale?: string): boolean {
  // Read the option, not the text: the digits can be in another script.
  return new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12 ?? false;
}

export function resolveHourCycle(hourCycle?: TimePickerHourCycle, locale?: string) {
  return hourCycle ?? (getIs12Hour(locale) ? 12 : 24);
}

export function to12Hour(hour24: number): { hour: number; period: TimePickerPeriodValue } {
  return { hour: hour24 % 12 || 12, period: hour24 >= 12 ? "PM" : "AM" };
}

export function to24Hour(hour12: number, period: TimePickerPeriodValue): number {
  return (hour12 % 12) + (period === "PM" ? 12 : 0);
}

const toSeconds = (time: TimeParts) => time.hour * 3600 + time.minute * 60 + time.second;

/** True when some second between `start` and `end` (of the day) lies in `min`..`max`. */
export function overlapsRange(
  start: number,
  end: number,
  min?: TimePickerValue,
  max?: TimePickerValue,
): boolean {
  const low = parseTime(min);
  const high = parseTime(max);
  if (low && end < toSeconds(low)) return false;
  if (high && start > toSeconds(high)) return false;
  return true;
}

export function isInRange(time: TimeParts, min?: TimePickerValue, max?: TimePickerValue) {
  const seconds = toSeconds(time);
  return overlapsRange(seconds, seconds, min, max);
}

/** Reads a model value as two ends. A value of the wrong shape is empty. */
export function toRange(value: TimePickerModelValue, range: boolean): TimePickerRangeValue {
  if (typeof value === "string") return { start: range ? "" : value, end: "" };
  return range ? { start: value.start ?? "", end: value.end ?? "" } : { start: "", end: "" };
}

/** The later of two times. A text that is not a time does not count. */
export function laterTime(a?: TimePickerValue, b?: TimePickerValue): TimePickerValue | undefined {
  const first = parseTime(a);
  const second = parseTime(b);
  if (!first) return second ? b : undefined;
  return second && toSeconds(second) > toSeconds(first) ? b : a;
}

/** `0, step, 2 * step, ...` below `limit`. */
export function steps(limit: number, step: number): number[] {
  const size = Math.max(1, Math.floor(step));
  return Array.from({ length: Math.ceil(limit / size) }, (_, i) => i * size);
}

function fromSeconds(seconds: number): TimeParts {
  return {
    hour: Math.floor(seconds / 3600),
    minute: Math.floor((seconds % 3600) / 60),
    second: seconds % 60,
  };
}

/** Moves a time inside `min`..`max`. Without seconds, only whole minutes are inside. */
export function clampTime(
  time: TimeParts,
  min?: TimePickerValue,
  max?: TimePickerValue,
  showSeconds = true,
): TimeParts {
  const low = parseTime(min);
  const high = parseTime(max);
  const unit = showSeconds ? 1 : 60;
  let seconds = toSeconds(time);
  if (low) seconds = Math.max(seconds, Math.ceil(toSeconds(low) / unit) * unit);
  if (high) seconds = Math.min(seconds, Math.floor(toSeconds(high) / unit) * unit);
  return fromSeconds(seconds);
}

/**
 * Changes one part of a time. A missing time starts at 00:00:00. `value` is the hour as the
 * list shows it (1 to 12 in a 12-hour cycle), or `AM` or `PM` for the period.
 */
export function withPart(
  current: TimeParts | null,
  part: "hour" | "minute" | "second" | "period",
  value: number | TimePickerPeriodValue,
  options: {
    hourCycle: TimePickerHourCycle;
    showSeconds: boolean;
    min?: TimePickerValue;
    max?: TimePickerValue;
  },
): TimePickerValue {
  const next = { ...(current ?? { hour: 0, minute: 0, second: 0 }) };
  const { period, hour: hour12 } = to12Hour(next.hour);
  if (part === "hour") {
    next.hour = options.hourCycle === 12 ? to24Hour(value as number, period) : (value as number);
  } else if (part === "period") {
    next.hour = to24Hour(hour12, value as TimePickerPeriodValue);
  } else {
    next[part] = value as number;
  }
  const clamped = clampTime(next, options.min, options.max, options.showSeconds);
  return formatTime(clamped, options.showSeconds);
}

/** Focuses the first editable part of a time field inside `root`. */
export function focusFirstPart(root: Element | null) {
  root
    ?.querySelector<HTMLElement>(
      "[data-reka-time-field-segment]:not([data-reka-time-field-segment=literal])",
    )
    ?.focus();
}

/** Digits in the script of the locale, such as `٠٩` for `ar-EG`. */
export function formatNumber(locale: string, value: number): string {
  return new Intl.NumberFormat(locale, { minimumIntegerDigits: 2, useGrouping: false }).format(
    value,
  );
}

/** `AM` and `PM` as the locale writes them. */
export function getPeriodLabels(locale: string): Record<TimePickerPeriodValue, string> {
  const label = (hour: number, fallback: TimePickerPeriodValue) =>
    new Intl.DateTimeFormat(locale, { hour: "numeric", hourCycle: "h12" })
      .formatToParts(new Date(2000, 0, 1, hour))
      .find((part) => part.type === "dayPeriod")?.value ?? fallback;
  return { AM: label(9, "AM"), PM: label(15, "PM") };
}

/**
 * Reka writes the period as `AM` or `PM`, and the hour of a 12-hour cycle with Latin digits.
 * This shows both the way the locale writes them. Other text stays as it is.
 */
export function localizeSegment(part: string, text: string, locale: string): string {
  if (part === "dayPeriod") {
    const labels = getPeriodLabels(locale);
    return text === "AM" || text === "PM" ? labels[text] : text;
  }
  const isLatinDigits = text !== "" && [...text].every((char) => char >= "0" && char <= "9");
  if (!isLatinDigits) return text;
  const format = new Intl.NumberFormat(locale, { useGrouping: false });
  return [...text].map((char) => format.format(Number(char))).join("");
}

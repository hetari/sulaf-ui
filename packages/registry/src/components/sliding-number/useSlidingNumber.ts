import type { SpringOptions, Transition } from "motion-v";

export const ROLLER_TRANSITION: SpringOptions = {
  stiffness: 200,
  damping: 20,
  mass: 0.4,
};

export const COUNT_TRANSITION: Transition = {
  type: "spring",
  stiffness: 90,
  damping: 50,
  restDelta: 0.001,
  restSpeed: 0.01,
};

export function intLength(units: number, factor: number) {
  return Math.floor(Math.abs(units) / factor).toString().length;
}

export type FormatNumberOptions = {
  decimals: number;
  decimalSeparator: string;
  thousandSeparator?: string;
  padLength: number;
};

export function formatNumber(
  value: number,
  { decimals, decimalSeparator, thousandSeparator, padLength }: FormatNumberOptions,
) {
  const fixed = Math.abs(value).toFixed(decimals);
  const sign = value < 0 && Number(fixed) !== 0 ? "-" : "";
  const [intPart = "0", fracPart] = fixed.split(".");
  let int = intPart.padStart(padLength, "0");
  if (thousandSeparator !== undefined) {
    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
  }
  return fracPart ? `${sign}${int}${decimalSeparator}${fracPart}` : `${sign}${int}`;
}

/** Formats a number for labels or non-roller display. Rollers always animate the raw numeric value. */
export type NumberFormatter = (value: number) => string;

export type CreateNumberFormatterOptions = Partial<FormatNumberOptions>;

const DEFAULT_FORMAT: FormatNumberOptions = {
  decimals: 0,
  decimalSeparator: ".",
  thousandSeparator: undefined,
  padLength: 0,
};

export function createNumberFormatter(options: CreateNumberFormatterOptions = {}): NumberFormatter {
  const resolved = { ...DEFAULT_FORMAT, ...options };
  return (value: number) => formatNumber(value, resolved);
}

export const numberFormatters = {
  plain: (value: number) => String(Math.round(value)),

  compact(value: number): string {
    if (value >= 1_000_000) {
      const scaled = value / 1_000_000;
      const text = scaled >= 10 ? scaled.toFixed(0) : scaled.toFixed(1);
      return `${text.replace(/\.0$/, "")}M`;
    }
    if (value >= 1000) {
      const scaled = value / 1000;
      const text = scaled >= 10 ? scaled.toFixed(0) : scaled.toFixed(1);
      return `${text.replace(/\.0$/, "")}k`;
    }
    return String(Math.round(value));
  },

  withThousandSeparator(separator = ","): NumberFormatter {
    return createNumberFormatter({ thousandSeparator: separator });
  },

  locale(locales?: Intl.LocalesArgument, options?: Intl.NumberFormatOptions): NumberFormatter {
    const formatter = new Intl.NumberFormat(locales, options);
    return (value: number) => formatter.format(value);
  },

  /** One-decimal kilo suffix (GitHub-style), e.g. 3200 → 3.2k */
  stars(value: number): string {
    if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
    return value.toLocaleString();
  },
} as const;

export function formatterDiffersFromPlain(formatter: NumberFormatter, value: number): boolean {
  return formatter(value) !== String(Math.round(value));
}

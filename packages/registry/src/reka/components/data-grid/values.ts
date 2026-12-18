import { CalendarDate, DateFormatter, parseDate } from "@internationalized/date";

import type {
  DataGridCellPosition,
  DataGridColumn,
  DataGridColumnMeta,
  DataGridFile,
  DataGridOption,
  DataGridTable,
  DataGridVariant,
} from "./types";

export const getMeta = (column: DataGridColumn): DataGridColumnMeta => column.columnDef.meta ?? {};

export const getVariant = (column: DataGridColumn): DataGridVariant =>
  getMeta(column).variant ?? "text";

export function getLabel(column: DataGridColumn): string {
  const { header } = column.columnDef;
  return getMeta(column).label ?? (typeof header === "string" ? header : column.id);
}

/** Marks a column with no `cell` of its own. `DataGridCell` renders its value by variant. */
export const variantCell = () => null;

/** A column with data, and not one that only holds controls, such as checkboxes. */
export const hasData = (column: DataGridColumn) => column.accessorFn !== undefined;

/** Column options for a column that only holds controls. */
export const CONTROL_COLUMN = {
  enableSorting: false,
  enableHiding: false,
  enableResizing: false,
  enableColumnFilter: false,
};

export function getOptions(meta: DataGridColumnMeta): readonly DataGridOption[] {
  return meta.variant === "select" || meta.variant === "multi-select" ? meta.options : [];
}

/** The path that a column writes to. A column with `accessorFn` has none, so it is read only. */
export function getAccessorKey(column: DataGridColumn): string | undefined {
  const key = (column.columnDef as { accessorKey?: string | number }).accessorKey;
  return key === undefined ? undefined : String(key);
}

/** The visible columns in the order they show: pinned to the start, the rest, pinned to the end. */
export const getDisplayColumns = (table: DataGridTable): DataGridColumn[] => [
  ...table.getStartVisibleLeafColumns(),
  ...table.getCenterVisibleLeafColumns(),
  ...table.getEndVisibleLeafColumns(),
];

type HasId = { id: string };

/** Where a cell is, by the ids of its row and column. */
export const getPosition = (cell: { row: HasId; column: HasId }): DataGridCellPosition => ({
  rowId: cell.row.id,
  columnId: cell.column.id,
});

/** A position as text, to compare cells or to keep them in a `Set`. */
export const toCellKey = ({ rowId, columnId }: DataGridCellPosition) =>
  JSON.stringify([rowId, columnId]);

/** Returns a copy of the row with the value at `path`, such as `address.city`. */
export function setValue<T>(row: T, path: string, value: unknown): T {
  const [key = "", ...rest] = path.split(".");
  const copy = (Array.isArray(row) ? [...row] : { ...row }) as Record<string, unknown>;
  copy[key] = rest.length ? setValue(copy[key] ?? {}, rest.join("."), value) : value;
  return copy as T;
}

/** Reads the value at `path`. */
export const getValue = (row: unknown, path: string): unknown =>
  path
    .split(".")
    .reduce<unknown>((value, key) => (value as Record<string, unknown> | undefined)?.[key], row);

export function isSame(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, index) => Object.is(item, b[index]));
  }
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  return Object.is(a, b);
}

export const isEmpty = (value: unknown) =>
  value === null || value === undefined || value === "" || (Array.isArray(value) && !value.length);

export function getEmptyValue(column: DataGridColumn): unknown {
  const meta = getMeta(column);
  if ("emptyValue" in meta) return meta.emptyValue;
  switch (getVariant(column)) {
    case "boolean":
      return false;
    case "multi-select":
    case "file":
      return [];
    case "text":
    case "long-text":
    case "url":
      return "";
    default:
      return null;
  }
}

/** The day of a value as `2026-01-31`, or an empty string. */
export function toDay(value: unknown): string {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return "";
    return new CalendarDate(value.getFullYear(), value.getMonth() + 1, value.getDate()).toString();
  }
  if (typeof value !== "string") return "";
  try {
    return parseDate(value.slice(0, 10)).toString();
  } catch {
    const time = Date.parse(value);
    return Number.isNaN(time) ? "" : toDay(new Date(time));
  }
}

/** Keeps the type of the column: `Date` stays `Date`, text stays text. */
export function fromDay(day: string, previous: unknown): unknown {
  if (!(previous instanceof Date)) return day;
  const { year, month, day: date } = parseDate(day);
  return new Date(year, month - 1, date);
}

// `Intl` formatters are slow to create, and every cell needs one.
const formatters = new Map<string, Intl.NumberFormat | DateFormatter>();

function getFormatter<T extends Intl.NumberFormat | DateFormatter>(key: string, create: () => T) {
  let formatter = formatters.get(key) as T | undefined;
  if (!formatter) formatters.set(key, (formatter = create()));
  return formatter;
}

const asText = (value: unknown): string => {
  if (isEmpty(value)) return "";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value as string | number | boolean);
};

/** A safe link, or `undefined`. Only web addresses, so a cell cannot run a script. */
export function toHref(text: string): string | undefined {
  if (!text) return undefined;
  try {
    const url = new URL(text.includes("://") ? text : `https://${text}`);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const asList = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/** A single value as a list of one. */
export const toList = (value: unknown): unknown[] => (Array.isArray(value) ? value : [value]);

/** The chosen values of a `select` or `multi-select` cell. */
export const getChosen = (value: unknown) => toList(value).filter(Boolean) as string[];

export const getFiles = (value: unknown) => asList(value) as DataGridFile[];

/** The text that a cell shows. */
export function formatValue(value: unknown, column: DataGridColumn, locale: string): string {
  const meta = getMeta(column);
  if (meta.formatValue) return meta.formatValue(value);
  if (isEmpty(value)) return "";

  if (meta.variant === "number" && typeof value === "number") {
    if (!meta.format) return String(value);
    const { format } = meta;
    return getFormatter(
      `${locale}${JSON.stringify(format)}`,
      () => new Intl.NumberFormat(locale, format),
    ).format(value);
  }
  if (meta.variant === "date") {
    const day = toDay(value);
    if (!day) return asText(value);
    // In UTC, so the server and the browser show the same day.
    return getFormatter(
      `${locale}-date`,
      () => new DateFormatter(locale, { dateStyle: "medium", timeZone: "UTC" }),
    ).format(parseDate(day).toDate("UTC"));
  }
  if (meta.variant === "select" || meta.variant === "multi-select") {
    return toList(value)
      .map((item) => meta.options.find((option) => option.value === item)?.label ?? asText(item))
      .join(", ");
  }
  return toText(value, column);
}

/** The text that copy writes. Paste reads the same text back. */
export function toText(value: unknown, column: DataGridColumn): string {
  const variant = getVariant(column);
  if (variant === "file") {
    return getFiles(value)
      .map((file) => file.name)
      .join(", ");
  }
  if (variant === "multi-select") return asList(value).map(asText).join(", ");
  if (variant === "date") return toDay(value) || asText(value);
  return asText(value);
}

const TRUE = new Set(["true", "yes", "1", "on", "checked"]);
const FALSE = new Set(["false", "no", "0", "off", "unchecked", ""]);

/** Reads pasted text for a column. `undefined` means that the text does not fit. */
export function parseText(text: string, column: DataGridColumn, previous?: unknown): unknown {
  const meta = getMeta(column);
  if (meta.parseValue) return meta.parseValue(text);
  const trimmed = text.trim();
  if (meta.variant === "file") return undefined;
  if (meta.variant === "boolean") {
    const lower = trimmed.toLowerCase();
    if (TRUE.has(lower)) return true;
    return FALSE.has(lower) ? false : undefined;
  }
  if (!trimmed) return getEmptyValue(column);

  if (meta.variant === "number") return parseNumber(trimmed, meta.min, meta.max);
  if (meta.variant === "date") {
    const day = toDay(trimmed);
    return day ? fromDay(day, previous) : undefined;
  }
  if (meta.variant === "select") return findOption(trimmed, meta.options);
  if (meta.variant === "multi-select") {
    const { options } = meta;
    const values = trimmed.split(",").map((item) => findOption(item.trim(), options));
    return values.includes(undefined) ? undefined : [...new Set(values)];
  }
  return text;
}

/**
 * Reads what the user typed in an editor. Text that did not change, or that is not a number in a
 * number column, keeps the old value. So `null` does not turn into an empty string.
 */
export function parseDraft(draft: string, column: DataGridColumn, previous: unknown): unknown {
  if (draft === toText(previous, column)) return previous;
  if (getVariant(column) !== "number") return draft;
  const value = parseText(draft, column);
  return value === undefined ? previous : value;
}

const findOption = (text: string, options: readonly DataGridOption[]) => {
  const lower = text.toLowerCase();
  return options.find(
    (option) => option.value.toLowerCase() === lower || option.label.toLowerCase() === lower,
  )?.value;
};

const NUMBER_CHARACTERS = "0123456789.-+eE";

/** Also reads `$1,234.50`. `min` and `max` limit the result. */
export function parseNumber(text: string, min = -Infinity, max = Infinity): number | undefined {
  const digits = [...text].filter((char) => NUMBER_CHARACTERS.includes(char)).join("");
  const value = Number(digits);
  if (!digits || Number.isNaN(value)) return undefined;
  return Math.min(max, Math.max(min, value));
}

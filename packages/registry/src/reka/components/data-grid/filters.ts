import type { FilterFn } from "@tanstack/vue-table";

import type { DataGridFeatures } from "./features";
import type { AnyRow, DataGridVariant } from "./types";
import { isEmpty, toDay, toList } from "./values";

export type DataGridFilterOperator =
  | "contains"
  | "notContains"
  | "equals"
  | "notEquals"
  | "startsWith"
  | "endsWith"
  | "lessThan"
  | "lessThanOrEqual"
  | "greaterThan"
  | "greaterThanOrEqual"
  | "isBetween"
  | "isAnyOf"
  | "isNoneOf"
  | "isTrue"
  | "isFalse"
  | "isEmpty"
  | "isNotEmpty";

export type DataGridFilterValue = {
  operator: DataGridFilterOperator;
  value?: string | number | string[];
  /** The upper limit of `isBetween`. */
  endValue?: string | number;
};

type Operators = readonly { label: string; value: DataGridFilterOperator }[];

const EMPTY: Operators = [
  { label: "Is empty", value: "isEmpty" },
  { label: "Is not empty", value: "isNotEmpty" },
];

const TEXT: Operators = [
  { label: "Contains", value: "contains" },
  { label: "Does not contain", value: "notContains" },
  { label: "Is", value: "equals" },
  { label: "Is not", value: "notEquals" },
  { label: "Starts with", value: "startsWith" },
  { label: "Ends with", value: "endsWith" },
  ...EMPTY,
];

const NUMBER: Operators = [
  { label: "Is", value: "equals" },
  { label: "Is not", value: "notEquals" },
  { label: "Is less than", value: "lessThan" },
  { label: "Is at most", value: "lessThanOrEqual" },
  { label: "Is more than", value: "greaterThan" },
  { label: "Is at least", value: "greaterThanOrEqual" },
  { label: "Is between", value: "isBetween" },
  ...EMPTY,
];

const DATE: Operators = [
  { label: "Is", value: "equals" },
  { label: "Is not", value: "notEquals" },
  { label: "Is before", value: "lessThan" },
  { label: "Is on or before", value: "lessThanOrEqual" },
  { label: "Is after", value: "greaterThan" },
  { label: "Is on or after", value: "greaterThanOrEqual" },
  { label: "Is between", value: "isBetween" },
  ...EMPTY,
];

const SELECT: Operators = [
  { label: "Is any of", value: "isAnyOf" },
  { label: "Is none of", value: "isNoneOf" },
  ...EMPTY,
];

const BOOLEAN: Operators = [
  { label: "Is checked", value: "isTrue" },
  { label: "Is not checked", value: "isFalse" },
];

const OPERATORS: Partial<Record<DataGridVariant, Operators>> = {
  number: NUMBER,
  date: DATE,
  select: SELECT,
  "multi-select": SELECT,
  boolean: BOOLEAN,
  file: EMPTY,
};

/** The operators that fit a cell variant. The first one is the default. */
export const getFilterOperators = (variant: DataGridVariant): Operators =>
  OPERATORS[variant] ?? TEXT;

const WITHOUT_VALUE = new Set<DataGridFilterOperator>([
  "isEmpty",
  "isNotEmpty",
  "isTrue",
  "isFalse",
]);

export const needsFilterValue = (operator: DataGridFilterOperator) => !WITHOUT_VALUE.has(operator);

const text = (value: unknown) =>
  isEmpty(value) ? "" : String(value as string | number).toLowerCase();

/** Two values that `<` and `===` can compare: numbers, days, or lower case text. */
function comparable(cell: unknown, value: unknown): [number | string, number | string] {
  if (typeof cell === "number" && typeof value === "number") return [cell, value];
  const day = toDay(value);
  // Only a value that starts with an ISO day. Browsers also read a date out of "Item 1".
  const cellDay = day && String(value).startsWith(day) ? toDay(cell) : "";
  return cellDay ? [cellDay, day] : [text(cell), text(value)];
}

/** Whether a cell passes the filter. A filter with no value yet lets every row pass. */
export function matchesFilter(cell: unknown, filter: DataGridFilterValue): boolean {
  const { operator, value, endValue } = filter;
  if (operator === "isEmpty") return isEmpty(cell);
  if (operator === "isNotEmpty") return !isEmpty(cell);
  if (operator === "isTrue") return cell === true;
  if (operator === "isFalse") return cell !== true;
  if (isEmpty(value)) return true;

  if (operator === "isAnyOf" || operator === "isNoneOf") {
    const wanted = toList(value);
    const found = toList(cell).some((item) => wanted.includes(item));
    return operator === "isAnyOf" ? found : !found;
  }
  if (operator === "contains") return text(cell).includes(text(value));
  if (operator === "notContains") return !text(cell).includes(text(value));
  if (operator === "startsWith") return text(cell).startsWith(text(value));
  if (operator === "endsWith") return text(cell).endsWith(text(value));

  const [a, b] = comparable(cell, value);
  if (operator === "equals") return a === b;
  if (operator === "notEquals") return a !== b;
  // An empty cell is not smaller or larger than anything.
  if (isEmpty(cell)) return false;
  if (operator === "lessThan") return a < b;
  if (operator === "lessThanOrEqual") return a <= b;
  if (operator === "greaterThan") return a > b;
  if (operator === "greaterThanOrEqual") return a >= b;

  if (a < b) return false;
  if (isEmpty(endValue)) return true;
  const [current, end] = comparable(cell, endValue);
  return current <= end;
}

/** The filter of every column. It reads a `DataGridFilterValue`. */
export const dataGridFilterFn: FilterFn<DataGridFeatures, AnyRow> = (row, columnId, filter) =>
  matchesFilter(row.getValue(columnId), filter as DataGridFilterValue);

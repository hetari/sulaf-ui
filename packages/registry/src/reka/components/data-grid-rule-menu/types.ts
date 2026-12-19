import type { DataGridColumn, DataGridMenuProps } from "../data-grid";

/** A rule belongs to one column, and `id` is the id of that column. */
export type DataGridRule = { id: string };

export type DataGridRuleMenuProps<TRule extends DataGridRule = DataGridRule> = Omit<
  DataGridMenuProps,
  "grid"
> & {
  /** The columns that can have a rule. */
  columns: DataGridColumn[];
  /** Returns a rule for a column. `previous` is there when the user picks another column. */
  createRule: (column: DataGridColumn, previous?: TRule) => TRule;
  /** Text of the button. */
  label: string;
  /** Text above the rules. */
  title: string;
  /** Text when there are no rules. */
  emptyTitle: string;
  /** Text of the button that adds a rule. */
  addLabel?: string;
  /** Most rules at once. The add button is blocked at this count. */
  maxRules?: number;
};

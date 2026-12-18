const cells = (count: number) => `${count} ${count === 1 ? "cell" : "cells"}`;
const rows = (count: number) => `${count} ${count === 1 ? "row" : "rows"}`;

/** What the grid tells screen readers. Replace any of them with the `messages` option. */
export const defaultMessages = {
  copied: (count: number) => `${cells(count)} copied`,
  cut: (count: number) => `${cells(count)} cut`,
  pasted: (count: number, skipped: number) =>
    `${cells(count)} pasted${skipped ? `, ${skipped} skipped` : ""}`,
  clipboardBlocked: () => "Your browser blocks the clipboard here. Use the keyboard.",
  cleared: (count: number) => `${cells(count)} cleared`,
  edited: (column: string, value: string) => `${column}: ${value || "empty"}`,
  rowsAdded: (count: number) => `${rows(count)} added`,
  rowsDeleted: (count: number) => `${rows(count)} deleted`,
  undone: () => "Undone",
  redone: () => "Redone",
  sorted: (columns: string) => (columns ? `Sorted by ${columns}` : "Sorting cleared"),
};

export type DataGridMessages = typeof defaultMessages;

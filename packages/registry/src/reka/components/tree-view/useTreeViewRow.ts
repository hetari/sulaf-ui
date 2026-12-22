import { injectTreeRootContext } from "reka-ui";
import type { TreeItemSelectEvent } from "reka-ui";
import { computed, watchEffect } from "vue";

import { useTreeViewContext } from "./context";

/**
 * The state of one row, and the keys of the tree pattern that Reka UI does not have:
 * `*`, `Ctrl + A`, `Shift + Space`, `Ctrl + Shift + Home / End`, and `Shift + Arrow` when the
 * selection toggles.
 */
export function useTreeViewRow<T>(
  value: () => T,
  disabled: () => boolean | undefined,
  emitSelect: (event: TreeItemSelectEvent<T>) => void,
) {
  const tree = injectTreeRootContext();
  const { disabledKeys, rowSelects, selectionBehavior } = useTreeViewContext();

  const keyOf = (item: unknown) => tree.getKey(item as Record<string, any>);
  const childrenOf = (item: unknown) =>
    tree.getChildren(item as Record<string, any>) as T[] | undefined;
  const key = computed(() => keyOf(value()));
  const hasChildren = computed(() => Boolean(childrenOf(value())));
  const isSelected = computed(() => tree.selectedKeySet.value.has(key.value));

  const descendants = (items: T[]): T[] =>
    items.flatMap((item) => [item, ...descendants(childrenOf(item) ?? [])]);

  watchEffect((onCleanup) => {
    const current = key.value;
    if (!disabled()) return;
    disabledKeys.add(current);
    onCleanup(() => disabledKeys.delete(current));
  });

  /** Emits `select` for keys that Reka UI does not send it for. */
  function emitRowSelect(item: unknown, originalEvent: KeyboardEvent) {
    const event = new CustomEvent("tree.select", {
      cancelable: true,
      detail: {
        originalEvent,
        value: item as T,
        isExpanded: tree.expandedKeys.value.has(keyOf(item)),
        isSelected: tree.selectedKeySet.value.has(keyOf(item)),
      },
    });
    emitSelect(event);
    return !event.defaultPrevented;
  }

  watchEffect((onCleanup) => {
    const current = key.value;
    rowSelects.set(current, emitRowSelect);
    onCleanup(() => {
      if (rowSelects.get(current) === emitRowSelect) rowSelects.delete(current);
    });
  });

  // A row asks its own listener. A row that is not on screen has none, so this row asks.
  const canSelect = (item: unknown, event: KeyboardEvent) =>
    (rowSelects.get(keyOf(item)) ?? emitRowSelect)(item, event);

  function openSiblings() {
    const rows = tree.expandedItems.value;
    const row = rows.find((entry) => entry._id === key.value);
    if (!row) return;
    const closed = rows
      .filter(
        (entry) =>
          entry.level === row.level &&
          entry.parentItem === row.parentItem &&
          entry.hasChildren &&
          !disabledKeys.has(entry._id) &&
          !tree.expanded.value.includes(entry._id),
      )
      .map((entry) => entry._id);
    if (closed.length) tree.expanded.value = [...tree.expanded.value, ...closed];
  }

  const isOn = (item: T) => tree.selectedKeySet.value.has(keyOf(item));
  const selection = () => (tree.modelValue.value ?? []) as T[];

  /** Adds the rows that can be selected to the selection, and returns how many it added. */
  function addRows(items: T[], event: KeyboardEvent) {
    const added = items.filter(
      (item) => !disabledKeys.has(keyOf(item)) && !isOn(item) && canSelect(item, event),
    );
    if (added.length) tree.modelValue.value = [...selection(), ...added] as never;
    return added.length;
  }

  /** Selects every row, or clears the selection when no other row can be selected. */
  function toggleAll(event: KeyboardEvent) {
    const all = descendants((tree.items.value ?? []) as T[]);
    if (addRows(all, event)) return;
    const removed = new Set(
      all
        .filter((item) => !disabledKeys.has(keyOf(item)) && isOn(item) && canSelect(item, event))
        .map(keyOf),
    );
    if (!removed.size) return;
    tree.modelValue.value = selection().filter((item) => !removed.has(keyOf(item))) as never;
  }

  /**
   * Selects the visible rows from this one to another: the first, the last, or the one that was
   * selected last.
   */
  function selectRange(to: "first" | "last" | "selected", event: KeyboardEvent) {
    const rows = tree.expandedItems.value;
    const here = rows.findIndex((entry) => entry._id === key.value);
    let there = to === "first" ? 0 : rows.length - 1;
    if (to === "selected") {
      const anchor = rows.findIndex((entry) => entry._id === tree.selectedKeys.value.at(-1));
      there = anchor < 0 ? here : anchor;
    }
    const range = rows
      .slice(Math.min(here, there), Math.max(here, there) + 1)
      .map((entry) => entry.value as T);
    // A folder that is selected takes its closed rows with it.
    addRows(tree.propagateSelect.value ? [...new Set(descendants(range))] : range, event);
  }

  /** Reka UI moves focus to an edge only in a virtual list when `Ctrl` is down. */
  function focusEdge(to: "first" | "last", row: HTMLElement) {
    if (tree.isVirtual.value) return;
    const rows = row
      .closest("[role=tree]")
      ?.querySelectorAll<HTMLElement>("[role=treeitem]:not([data-disabled]):not([inert])");
    rows?.[to === "first" ? 0 : rows.length - 1]?.focus();
  }

  /** Toggles the row that focus is about to move to. */
  function toggleNeighbor(step: 1 | -1, event: KeyboardEvent) {
    const rows = tree.expandedItems.value;
    let index = rows.findIndex((entry) => entry._id === key.value);
    for (let tries = 1; tries < rows.length; tries++) {
      index += step;
      if (tree.loop.value) index = (index + rows.length) % rows.length;
      const next = rows[index];
      if (!next) return;
      if (disabledKeys.has(next._id)) continue;
      if (canSelect(next.value, event)) tree.onSelect(next.value);
      return;
    }
  }

  function onKeydown(event: KeyboardEvent) {
    // A form field inside a row owns its keys.
    if (event.target !== event.currentTarget || tree.disabled.value) return;
    const multiple = tree.multiple.value;
    const command = event.ctrlKey || event.metaKey;
    if (event.key === "*") openSiblings();
    else if (multiple && command && event.key.toLowerCase() === "a") toggleAll(event);
    else if (multiple && event.shiftKey && event.key === " ") {
      selectRange("selected", event);
      // Otherwise Reka UI also toggles this row.
      event.stopImmediatePropagation();
    } else if (multiple && command && event.shiftKey && ["Home", "End"].includes(event.key)) {
      const edge = event.key === "Home" ? "first" : "last";
      selectRange(edge, event);
      focusEdge(edge, event.currentTarget as HTMLElement);
      event.preventDefault();
      // The virtual list moves focus itself, so the key goes on to it.
      return;
    } else {
      const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
      if (step && multiple && event.shiftKey && selectionBehavior.value === "toggle")
        toggleNeighbor(step, event);
      return;
    }
    event.preventDefault();
    // Otherwise the typeahead of the tree also reads the key.
    event.stopPropagation();
  }

  return { tree, hasChildren, isSelected, onKeydown };
}

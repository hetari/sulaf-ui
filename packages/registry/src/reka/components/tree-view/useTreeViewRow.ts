import { injectTreeRootContext } from "reka-ui";
import { computed, watchEffect } from "vue";

import { useTreeViewContext } from "./context";

/**
 * The state of one row, and the keys of the tree pattern that Reka UI does not have:
 * `*`, `Ctrl + A`, and `Shift + Arrow` when the selection toggles.
 */
export function useTreeViewRow<T>(value: () => T, disabled: () => boolean | undefined) {
  const tree = injectTreeRootContext();
  const { disabledKeys, selectionBehavior } = useTreeViewContext();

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

  /** Selects every row, or clears the selection when every row is already selected. */
  function toggleAll() {
    const all = descendants((tree.items.value ?? []) as T[]).filter(
      (item) => !disabledKeys.has(keyOf(item)),
    );
    const keys = new Set(all.map(keyOf));
    const current = (tree.modelValue.value ?? []) as T[];
    const kept = current.filter((item) => !keys.has(keyOf(item)));
    const hasAll = all.every((item) => tree.selectedKeySet.value.has(keyOf(item)));
    tree.modelValue.value = (hasAll ? kept : [...kept, ...all]) as never;
  }

  /** Toggles the row that focus is about to move to. */
  function toggleNeighbor(step: 1 | -1) {
    const rows = tree.expandedItems.value;
    let index = rows.findIndex((entry) => entry._id === key.value);
    for (let tries = 1; tries < rows.length; tries++) {
      index += step;
      if (tree.loop.value) index = (index + rows.length) % rows.length;
      const next = rows[index];
      if (!next) return;
      if (disabledKeys.has(next._id)) continue;
      tree.onSelect(next.value);
      return;
    }
  }

  function onKeydown(event: KeyboardEvent) {
    // A form field inside a row owns its keys.
    if (event.target !== event.currentTarget || tree.disabled.value) return;
    const multiple = tree.multiple.value;
    if (event.key === "*") openSiblings();
    else if (multiple && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a")
      toggleAll();
    else {
      const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
      if (step && multiple && event.shiftKey && selectionBehavior.value === "toggle")
        toggleNeighbor(step);
      return;
    }
    event.preventDefault();
    // Otherwise the typeahead of the tree also reads the key.
    event.stopPropagation();
  }

  return { tree, hasChildren, isSelected, onKeydown };
}

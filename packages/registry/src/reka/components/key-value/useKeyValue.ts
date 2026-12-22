import { type Ref, computed, nextTick } from "vue";

import type { KeyValueContext } from "./context";
import { createKeyValuePair, parsePairs } from "./parse";
import type { KeyValueErrors, KeyValuePair, KeyValueProps } from "./types";

export function useKeyValue(
  props: KeyValueProps,
  model: Ref<KeyValuePair[]>,
  root: Ref<HTMLElement | undefined>,
) {
  const pairs = model;
  const disabled = computed(() => Boolean(props.disabled));
  const readonly = computed(() => Boolean(props.readonly));
  const disableAnimation = computed(() => Boolean(props.disableAnimation));
  const locked = computed(() => disabled.value || readonly.value);

  const errors = computed(() => {
    const result = new Map<string, KeyValueErrors>();
    const seen = new Set<string>();

    for (const pair of pairs.value) {
      const error: KeyValueErrors = {};
      const key = props.trim ? pair.key.trim() : pair.key;
      const value = props.trim ? pair.value.trim() : pair.value;

      if (!key && value) error.key = "Enter a key";
      else if (key) {
        if (!props.allowDuplicateKeys && seen.has(key)) error.key = "Use a different key";
        seen.add(key);
        error.key ??= props.validateKey?.(pair.key, pair) || undefined;
      }
      // A row with no text at all is a placeholder, so it is not checked.
      if (key || value) error.value = props.validateValue?.(pair.value, pair) || undefined;

      if (error.key || error.value) result.set(pair.id, error);
    }
    return result;
  });

  const canAdd = computed(
    () => !locked.value && (props.maxItems === undefined || pairs.value.length < props.maxItems),
  );
  const canRemove = computed(() => !locked.value && pairs.value.length > (props.minItems ?? 0));

  function focus(index: number, field: "key" | "value") {
    nextTick(() => {
      const items = root.value?.querySelectorAll('[data-slot="key-value-item"]') ?? [];
      // A removed row stays in the page, inert, until its exit ends.
      const item = [...items].filter((el) => !el.closest("[inert]"))[index];
      item?.querySelector<HTMLElement>(`[data-slot="key-value-${field}-input"]`)?.focus();
    });
  }

  function add(key = "", value = "") {
    if (!canAdd.value) return;
    const next = [...pairs.value, createKeyValuePair(key, value)];
    model.value = next;
    focus(next.length - 1, "key");
  }

  function remove(id: string) {
    if (!canRemove.value) return;
    const next = pairs.value.filter((pair) => pair.id !== id);
    const index = pairs.value.findIndex((pair) => pair.id === id);
    model.value = next;
    // The focused button is about to leave the page, so move focus to a neighbor row.
    if (next.length) focus(Math.min(index, next.length - 1), "key");
    else
      nextTick(() =>
        root.value?.querySelector<HTMLElement>('[data-slot="key-value-add"]')?.focus(),
      );
  }

  function update(id: string, patch: Partial<Pick<KeyValuePair, "key" | "value">>) {
    if (locked.value) return;
    model.value = pairs.value.map((pair) => (pair.id === id ? { ...pair, ...patch } : pair));
  }

  function normalize(id: string) {
    const pair = pairs.value.find((p) => p.id === id);
    if (!pair || !props.trim) return;
    if (pair.key.trim() !== pair.key || pair.value.trim() !== pair.value) {
      update(id, { key: pair.key.trim(), value: pair.value.trim() });
    }
  }

  function paste(id: string, text: string, field: "key" | "value") {
    // A single line in a value field is just text. Only a multi-line paste is a list.
    if (locked.value || (field === "value" && !text.trim().includes("\n"))) return false;

    const parsed = parsePairs(text, props);
    if (!parsed.length) return false;

    const index = pairs.value.findIndex((pair) => pair.id === id);
    const current = pairs.value[index];
    // An empty row takes the first pasted pair. Otherwise the pairs go after the row.
    const replaces = Boolean(current) && !current?.key && !current?.value;
    const start = replaces ? index : index + 1;
    const kept = pairs.value.length - (replaces ? 1 : 0);
    const room = props.maxItems === undefined ? parsed.length : props.maxItems - kept;
    const added = parsed.slice(0, Math.max(room, 0)).map((p) => createKeyValuePair(p.key, p.value));
    const first = added[0];
    if (!first) return true;
    // The empty row stays and fills in, so it keeps its focus and only the other rows open.
    if (replaces && current) first.id = current.id;

    const next = [...pairs.value];
    next.splice(start, replaces ? 1 : 0, ...added);
    model.value = next;
    return true;
  }

  const context: KeyValueContext = {
    pairs,
    errors,
    disabled,
    readonly,
    disableAnimation,
    canAdd,
    canRemove,
    add,
    remove,
    update,
    normalize,
    paste,
    focus,
  };

  return context;
}

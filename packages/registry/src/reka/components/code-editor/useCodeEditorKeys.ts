import { toValue } from "vue";

import type { UseCodeEditorKeysOptions } from "./types";

/** Number of spaces at the start of a line, up to `max`. */
function countSpaces(line: string, max = line.length) {
  let count = 0;
  while (count < max && line[count] === " ") count++;
  return count;
}

/** Replaces a range as typing does, so that undo still works. */
function replaceRange(field: HTMLTextAreaElement, start: number, end: number, text: string) {
  field.setSelectionRange(start, end);
  // Deprecated, but still the only way to add to the undo history. jsdom does not have it.
  if (document.execCommand?.(text ? "insertText" : "delete", false, text)) return;
  field.setRangeText(text, start, end, "end");
  field.dispatchEvent(new Event("input", { bubbles: true }));
}

/** Indents with Tab and Shift+Tab, and keeps the indent on Enter. Escape frees the next Tab. */
export function useCodeEditorKeys(options: UseCodeEditorKeysOptions) {
  // Without a way out, Tab would trap keyboard users in the field.
  let leaving = false;

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      // The first Escape only frees Tab, so it does not also close a dialog around the editor.
      if (!leaving && !toValue(options.readonly)) event.preventDefault();
      leaving = true;
      return;
    }
    if (event.key === "Shift") return;
    const free = leaving;
    leaving = false;

    if (toValue(options.readonly) || event.isComposing) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Tab" && !free) indent(event);
    else if (event.key === "Enter") newLine(event);
  }

  // Coming back to the field starts over: Tab indents again.
  function onBlur() {
    leaving = false;
  }

  function newLine(event: KeyboardEvent) {
    event.preventDefault();
    const field = event.target as HTMLTextAreaElement;
    const { value, selectionStart: start, selectionEnd: end } = field;
    const line = value.slice(value.lastIndexOf("\n", start - 1) + 1, start);
    replaceRange(field, start, end, `\n${" ".repeat(countSpaces(line))}`);
  }

  function indent(event: KeyboardEvent) {
    event.preventDefault();
    const field = event.target as HTMLTextAreaElement;
    const { value, selectionStart: start, selectionEnd: end } = field;
    const size = toValue(options.tabSize);
    const manyLines = value.slice(start, end).includes("\n");

    if (!event.shiftKey && !manyLines) {
      replaceRange(field, start, end, " ".repeat(size));
      return;
    }

    // `lastIndexOf` reads a negative index as 0, so it would skip an empty first line.
    const from = start && value.lastIndexOf("\n", start - 1) + 1;
    // A selection that ends at the start of a line leaves that line alone.
    const next = value.indexOf("\n", manyLines ? end - 1 : end);
    const to = next === -1 ? value.length : next;
    const lines = value.slice(from, to).split("\n");
    const changed = lines
      .map((line) =>
        event.shiftKey ? line.slice(countSpaces(line, size)) : `${" ".repeat(size)}${line}`,
      )
      .join("\n");

    if (changed === value.slice(from, to)) return;
    replaceRange(field, from, to, changed);
    if (manyLines) {
      field.setSelectionRange(from, from + changed.length);
      return;
    }
    const caret = Math.max(from, start - (to - from - changed.length));
    field.setSelectionRange(caret, caret);
  }

  return { onKeydown, onBlur };
}

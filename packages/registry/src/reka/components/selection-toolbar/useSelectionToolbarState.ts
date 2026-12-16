import { unrefElement, useDebounceFn, useEventListener, useTimeoutFn } from "@vueuse/core";
import type { MaybeElement } from "@vueuse/core";
import { ref, shallowRef, toValue, watch } from "vue";
import type { MaybeRefOrGetter, Ref } from "vue";

import type { SelectionReference } from "./types";

export interface UseSelectionToolbarStateOptions {
  open: Ref<boolean>;
  /** `undefined` watches the document. `null` waits for the element. */
  container: MaybeRefOrGetter<MaybeElement | null | undefined>;
  /** The toolbar element. */
  content: MaybeRefOrGetter<MaybeElement>;
  focusShortcut: MaybeRefOrGetter<string | false | undefined>;
  onSelectionChange: (text: string) => void;
}

const SELECTING_KEYS = new Set(["Home", "End", "PageUp", "PageDown"]);

/** Tells if a key event matches a combination such as `Control+Shift+F8`. */
function matchesShortcut(event: KeyboardEvent, shortcut: string) {
  const pressed = [
    event.altKey && "alt",
    event.ctrlKey && "control",
    event.metaKey && "meta",
    event.shiftKey && "shift",
    event.key === " " ? "space" : event.key.toLowerCase(),
  ].filter(Boolean);
  const wanted = shortcut.toLowerCase().split("+");
  return pressed.length === wanted.length && wanted.every((key) => pressed.includes(key));
}

function sameRect(a: DOMRect, b: DOMRect) {
  return a.top === b.top && a.left === b.left && a.width === b.width && a.height === b.height;
}

/** Follows the text selection and tells when to show the toolbar. */
export function useSelectionToolbarState(options: UseSelectionToolbarStateOptions) {
  const { open } = options;
  const selectedText = ref("");
  const reference = shallowRef<SelectionReference | null>(null);

  let lastRect: DOMRect | null = null;
  let returnFocus: HTMLElement | null = null;
  let jumped = false;

  const containerElement = () => {
    const container = toValue(options.container);
    return container === undefined || container === null ? null : unrefElement(container);
  };

  function setText(text: string) {
    if (text === selectedText.value) return;
    selectedText.value = text;
    options.onSelectionChange(text);
  }

  function restoreFocus() {
    const content = unrefElement(options.content);
    const previous = returnFocus;
    returnFocus = null;
    jumped = false;
    if (!content?.contains(document.activeElement)) return;
    const target =
      previous?.isConnected && !content.contains(previous) ? previous : containerElement();
    target?.focus({ preventScroll: true });
  }

  /** Closes the toolbar and forgets the selected text. The selection itself stays. */
  function close({ restore = true } = {}) {
    if (!open.value && !selectedText.value) return;
    if (restore) restoreFocus();
    else {
      returnFocus = null;
      jumped = false;
    }
    open.value = false;
    lastRect = null;
    setText("");
  }

  /** Clears the selection too. */
  function clear(closeOptions?: { restore?: boolean }) {
    window.getSelection()?.removeAllRanges();
    close(closeOptions);
  }

  /** Escape. After a shortcut jump, keep the selection. Otherwise clear it. */
  function dismiss() {
    if (jumped) {
      restoreFocus();
      open.value = false;
    } else clear();
  }

  function updateSelection() {
    // A field inside the toolbar, such as a link input, has its own selection.
    if (unrefElement(options.content)?.contains(document.activeElement)) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return close();
    const text = selection.toString().trim();
    if (!text) return close();

    const range = selection.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const element = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;

    if (toValue(options.container) !== undefined) {
      const container = containerElement();
      if (!container) return;
      if (!element || !container.contains(element)) return close();
    }

    const rect = range.getBoundingClientRect();
    if (open.value && text === selectedText.value && lastRect && sameRect(lastRect, rect)) return;

    lastRect = rect;
    const live = range.cloneRange();
    reference.value = {
      getBoundingClientRect: () => live.getBoundingClientRect(),
      contextElement: element ?? undefined,
    };
    setText(text);
    open.value = true;
  }

  // Wait one tick so the browser has finished the selection.
  const { start: scheduleUpdate } = useTimeoutFn(updateSelection, 0, { immediate: false });

  useEventListener(
    () => (toValue(options.container) === undefined ? globalThis.document : containerElement()),
    "mouseup",
    () => scheduleUpdate(),
  );

  useEventListener(globalThis.document, "keydown", (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing) return;
    const extending =
      event.shiftKey && (event.key.startsWith("Arrow") || SELECTING_KEYS.has(event.key));
    const selectAll = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a";
    if (extending || selectAll) scheduleUpdate();
  });

  // A long press and the selection handles send no `mouseup`, so touch follows the selection.
  let touching = false;
  const updateAfterPause = useDebounceFn(scheduleUpdate, 300);
  useEventListener(globalThis.document, "pointerdown", (event: PointerEvent) => {
    touching = event.pointerType !== "mouse";
  });

  useEventListener(globalThis.document, "selectionchange", () => {
    // A field inside the toolbar, such as a link input, has its own selection.
    if (unrefElement(options.content)?.contains(document.activeElement)) return;
    if (!window.getSelection()?.toString().trim()) close();
    else if (touching) void updateAfterPause();
  });

  // Alt+F10 moves focus into the toolbar.
  useEventListener(globalThis.document, "keydown", (event: KeyboardEvent) => {
    const shortcut = toValue(options.focusShortcut);
    const content = unrefElement(options.content);
    if (!open.value || !shortcut || !content || event.defaultPrevented || event.isComposing) return;
    if (!matchesShortcut(event, shortcut) || content.contains(event.target as Node)) return;

    const items = content.querySelectorAll<HTMLElement>(
      '[data-slot="selection-toolbar-item"]:not([disabled])',
    );
    const item = [...items].find((el) => el.tabIndex === 0) ?? items[0];
    if (!item) return;
    item.focus({ preventScroll: true });
    if (document.activeElement === item) {
      jumped = true;
      event.preventDefault();
    }
  });

  // Remember where focus came from, to give it back later.
  useEventListener(globalThis.document, "focusin", (event: FocusEvent) => {
    const content = unrefElement(options.content);
    if (!open.value || !content) return;
    if (!content.contains(event.target as Node)) {
      // A format command visits the editor and comes back at once, which is not leaving.
      queueMicrotask(() => {
        if (content.contains(document.activeElement)) return;
        jumped = false;
        returnFocus = null;
      });
    } else if (
      event.relatedTarget instanceof HTMLElement &&
      !content.contains(event.relatedTarget)
    ) {
      returnFocus = event.relatedTarget;
    }
  });

  // A closed toolbar owns no text, even if the parent closed it.
  watch(open, (value) => {
    if (!value) {
      lastRect = null;
      setText("");
    }
  });

  return { selectedText, reference, close, clear, dismiss, refresh: scheduleUpdate };
}

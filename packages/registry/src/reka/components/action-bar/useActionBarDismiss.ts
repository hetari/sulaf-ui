import { unrefElement, useEventListener, useTimeoutFn } from "@vueuse/core";
import type { MaybeElementRef } from "@vueuse/core";
import { watch } from "vue";
import type { Ref } from "vue";

// Menus and dialogs that can sit above the bar.
const LAYERS = '[role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"]';

/** Closes the bar on Escape, and gives focus back when a focused bar closes. */
export function useActionBarDismiss(
  bar: MaybeElementRef,
  open: Readonly<Ref<boolean>>,
  onEscape: (event: KeyboardEvent) => void,
) {
  // Where focus came from.
  let origin: HTMLElement | null = null;

  const contains = (node: Node | null) => Boolean(unrefElement(bar)?.contains(node));

  function isInLayerAbove(element: Element) {
    const layer = element.closest?.(LAYERS);
    return Boolean(layer && !layer.contains(unrefElement(bar) ?? null));
  }

  function giveBack() {
    const active = document.activeElement;
    // Focus that is somewhere else means the user has moved on.
    if (active && active !== document.body && !contains(active)) return;
    if (origin?.isConnected) origin.focus({ preventScroll: true });
  }

  // Deferred, so the DOM and Reka's own focus return are done first.
  const { start, stop } = useTimeoutFn(giveBack, 0, { immediate: false });

  useEventListener("keydown", (event: KeyboardEvent) => {
    if (!open.value || event.key !== "Escape" || event.defaultPrevented || event.isComposing)
      return;
    const target = event.target as Element;
    // An open tooltip (`delayed-open`, `instant-open`) or a layer above takes Escape first.
    const tooltip = document.querySelector(
      '[data-state="delayed-open"], [data-state="instant-open"]',
    );
    if (tooltip || isInLayerAbove(target)) return;
    onEscape(event);
  });

  watch(open, (isOpen) => {
    if (!isOpen) return start();
    stop();
    origin = null;
  });

  return {
    onFocusin(event: FocusEvent) {
      const from = event.relatedTarget as HTMLElement | null;
      if (from && !contains(from) && !isInLayerAbove(from)) origin = from;
    },
  };
}

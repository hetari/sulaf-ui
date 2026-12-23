import SelectionArea from "@viselect/vanilla";
import { useEventListener } from "@vueuse/core";
import { injectConfigProviderContext, useId } from "reka-ui";
import { onWatcherCleanup, watch } from "vue";
import type { Ref } from "vue";

import type { MarqueeSelectContext } from "./context";

/** A press on one of these never starts a box: it is meant for the control. */
const CONTROLS =
  "a[href],button,input,select,textarea,label,summary,[contenteditable],[role=option],[data-marquee-ignore]";

type Mode = "replace" | "add" | "toggle";

const modeOf = (event: MouseEvent | TouchEvent | KeyboardEvent): Mode =>
  event.shiftKey ? "add" : event.ctrlKey || event.metaKey ? "toggle" : "replace";

/**
 * Draws the box with Viselect, which also scrolls the view near its edges, and turns what the box
 * covers into the selection.
 */
export function useMarqueeSelect(
  viewport: Readonly<Ref<HTMLElement | null>>,
  context: MarqueeSelectContext,
  classes: { box: () => string; layer: string },
) {
  const id = useId(undefined, "sulaf-marquee-select");
  const config = injectConfigProviderContext(null);

  let area: SelectionArea | undefined;
  let active = false;
  let dragged = false;
  let over = false;
  let mode: Mode = "replace";
  let base = new Set<Element>();
  let hits = new Set<Element>();
  let initial: ReturnType<MarqueeSelectContext["getValues"]> = [];
  // The item that the drag took focus from.
  let focused: (typeof initial)[number] | undefined;

  function write(values: typeof initial) {
    const current = context.getValues();
    if (values.length !== current.length || values.some((value, i) => value !== current[i])) {
      context.setValues(values);
    }
  }

  // Decided again from the selection at the start, so the box gives back what it no longer covers.
  function apply() {
    const items = context.getItems();
    // Selected values with no rendered item, such as filtered rows.
    const hidden =
      mode === "replace"
        ? []
        : initial.filter((value) => !items.some((item) => item.value === value));
    const next = items.filter(({ ref }) => {
      const was = base.has(ref);
      if (ref.hasAttribute("data-disabled")) return was;
      if (mode === "add") return was || hits.has(ref);
      return mode === "toggle" ? was !== hits.has(ref) : hits.has(ref);
    });
    const values = [...hidden, ...next.map((item) => item.value!)];
    // As in Reka, a selection over `max` is blocked. `invalid` fires once each time it goes over.
    const max = context.max.value;
    if (context.multiple.value && max && values.length > max) {
      if (!over) context.onInvalid(values[max]!);
      over = true;
      return;
    }
    over = false;
    write(values);
  }

  function cancel() {
    active = false;
    area?.cancel();
    write(initial);
    if (focused !== undefined) context.highlight(focused);
    context.onEnd({ canceled: true });
  }

  watch(
    [viewport, context.intersect, context.threshold, () => config?.teleportTo?.value],
    ([element, intersect, threshold, teleportTo]) => {
      if (!element) return;
      element.setAttribute("data-marquee", id);
      // Reka makes the viewport a Tab stop with no name. The items are the way in, and focus scrolls.
      element.setAttribute("tabindex", "-1");
      const instance = new SelectionArea({
        selectables: `[data-marquee="${id}"] [data-slot="marquee-select-item"]`,
        startAreas: [element],
        boundaries: [element],
        container: teleportTo ?? "body",
        selectionContainerClass: classes.layer,
        // A one-finger drag on a touch screen scrolls, so it is left alone.
        features: { touch: false, range: false, singleTap: { allow: false } },
        behaviour: {
          overlap: "keep",
          intersect,
          startThreshold: Math.max(1, threshold),
          scrolling: { speedDivider: 4, startScrollMargins: { x: 0, y: 32 } },
        },
      });
      area = instance;

      instance.on("beforestart", ({ event }) => {
        dragged = false;
        const target = event?.target as Element | null;
        if (context.disabled.value || !context.multiple.value || target?.closest(CONTROLS)) {
          return false;
        }
        mode = modeOf(event!);
        // Keeps the page's text unselected and the focus where it is.
        event!.preventDefault();
      });

      instance.on("start", () => {
        instance.clearSelection(true, true);
        instance.getSelectionArea().className = classes.box();
        // Reka scrolls to the selection when the focus is inside, which would fight the box.
        const holder = document.activeElement as HTMLElement | null;
        focused = context.getItems().find((item) => item.ref === holder)?.value;
        if (element.contains(holder)) holder?.blur();
        active = dragged = true;
        over = false;
        initial = [...context.getValues()];
        base = new Set(
          context
            .getItems()
            .filter((item) => item.ref.getAttribute("data-state") === "checked")
            .map((item) => item.ref),
        );
        hits = new Set();
        context.onStart();
      });

      instance.on("move", ({ event, store }) => {
        // Autoscroll can send one more frame after the release.
        if (!active) return;
        if (event) mode = modeOf(event);
        hits = new Set(store.selected);
        apply();
      });

      instance.on("stop", ({ event, store }) => {
        if (!active) return;
        active = false;
        hits = new Set(store.selected);
        apply();
        context.onEnd({ canceled: false });

        // The keyboard goes on from the covered item closest to where the pointer let go.
        const { clientX = 0, clientY = 0 } = (event ?? {}) as MouseEvent;
        const distance = (node: Element) => {
          const rect = node.getBoundingClientRect();
          return Math.hypot(rect.x + rect.width / 2 - clientX, rect.y + rect.height / 2 - clientY);
        };
        const nearest = context
          .getItems()
          .filter((item) => hits.has(item.ref))
          .sort((a, b) => distance(a.ref) - distance(b.ref))[0];
        const next = nearest ? nearest.value : focused;
        if (next !== undefined) context.highlight(next);
      });

      onWatcherCleanup(() => {
        active = false;
        instance.destroy();
        area = undefined;
      });
    },
    { flush: "post" },
  );

  // A click on empty space clears the selection.
  useEventListener(viewport, "click", (event) => {
    const target = event.target as Element;
    if (dragged || context.disabled.value || !context.multiple.value) return;
    if (modeOf(event) === "replace" && !target.closest(CONTROLS)) write([]);
  });

  useEventListener(viewport, "keydown", (event) => {
    if (event.key !== "Escape" || context.disabled.value || !context.multiple.value) return;
    if (!context.getValues().length) return;
    event.preventDefault();
    event.stopPropagation();
    write([]);
  });

  // The modifiers count while the pointer holds still.
  useEventListener(
    ["keydown", "keyup"],
    (event: KeyboardEvent) => {
      if (!active) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        cancel();
      } else if (["Shift", "Control", "Meta"].includes(event.key)) {
        mode = modeOf(event);
        apply();
      }
    },
    { capture: true },
  );
}

import { usePreferredReducedMotion } from "@vueuse/core";
import { type Ref, computed } from "vue";

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const ENTER_MS = 220;
const LEAVE_MS = 150;
const STAGGER_MS = 45;
/** The last pasted row starts no later than this. */
const MAX_STAGGER_MS = 300;
/** A bigger change shows at once, so a long paste stays smooth. */
const MAX_ROWS = 30;
const SHIFT = "translateY(-6px)";

type Row = { el: HTMLElement; done: () => void; leaving: boolean };

/** `TransitionGroup` hooks that open the space of a new row and close the space of a removed one. */
export function useRowMotion(disabled: Ref<boolean>) {
  const reducedMotion = usePreferredReducedMotion();
  const animated = computed(() => !disabled.value && reducedMotion.value !== "reduce");
  let queue: Row[] = [];

  function play() {
    const rows = queue;
    queue = [];
    if (rows.length > MAX_ROWS) {
      for (const row of rows) row.done();
      return;
    }

    // Read every row before any of them moves, so the browser lays out the list only once.
    const measured = rows.map((row) => {
      const { marginBottom, opacity, transform } = getComputedStyle(row.el);
      const parent = row.el.parentElement;
      const gap = (parent && Number.parseFloat(getComputedStyle(parent).rowGap)) || 0;
      // This margin cancels the height and the gap. Unlike a transform, it also moves what comes
      // after the list. Unlike `height`, it works with any padding or border on the row.
      const closed = `${-(row.el.offsetHeight + gap)}px`;
      return { ...row, closed, marginBottom, opacity, transform };
    });

    const entering = measured.filter((row) => !row.leaving);
    const step = Math.min(STAGGER_MS, MAX_STAGGER_MS / entering.length);

    for (const [index, row] of entering.entries()) {
      row.el.animate(
        { marginBottom: [row.closed, row.marginBottom] },
        { duration: ENTER_MS, easing: EASE_OUT },
      );
      row.el.animate(
        { opacity: ["0", row.opacity], transform: [SHIFT, row.transform] },
        { duration: ENTER_MS, delay: index * step, easing: EASE_OUT, fill: "backwards" },
      ).onfinish = row.done;
    }

    // Starts from the current values, so a row removed while it opens turns around in place.
    for (const row of measured.filter(({ leaving }) => leaving)) {
      row.el.animate(
        {
          marginBottom: [row.marginBottom, row.closed],
          opacity: [row.opacity, "0"],
          transform: [row.transform, SHIFT],
        },
        { duration: LEAVE_MS, easing: EASE_OUT, fill: "forwards" },
      ).onfinish = row.done;
    }
  }

  function add(row: Row) {
    if (!queue.length) queueMicrotask(play);
    queue.push(row);
  }

  function enter(el: Element, done: () => void) {
    if (!animated.value) return done();
    add({ el: el as HTMLElement, done, leaving: false });
  }

  function leave(el: Element, done: () => void) {
    if (!animated.value) return done();
    // The row is already gone for the user, so it takes no clicks or focus.
    el.setAttribute("inert", "");
    add({ el: el as HTMLElement, done, leaving: true });
  }

  return { enter, leave };
}

import { usePreferredReducedMotion } from "@vueuse/core";

/** Over this many rows at once, they open and close with no motion. */
const MAX_ROWS = 30;

/** What a row looks like now, also halfway through a motion. */
function snapshot(row: HTMLElement): Keyframe {
  const style = getComputedStyle(row);
  return {
    height: style.height,
    minHeight: "0px",
    paddingBlockStart: style.paddingBlockStart,
    paddingBlockEnd: style.paddingBlockEnd,
    marginBlockStart: style.marginBlockStart,
    opacity: style.opacity,
    translate: style.translate,
    filter: style.filter,
  };
}

/** A closed row gives up its height, so the rows below move up with it. */
export function useRowLeave(disabled: () => boolean | undefined) {
  const motion = usePreferredReducedMotion();
  const leaving = new Map<string, HTMLElement>();
  let count: number | undefined;
  let bulk = false;

  /** Call it with the number of visible rows before they render. */
  function countRows(next: number) {
    bulk = count !== undefined && Math.abs(next - count) > MAX_ROWS;
    count = next;
  }

  /**
   * How a new row comes in. A row that opens again while it leaves goes back from where it is,
   * with `resume`, in place of the enter motion.
   */
  function enterRow(key: string): { enters: boolean; resume?: (row: HTMLElement) => void } {
    const old = leaving.get(key);
    leaving.delete(key);
    // Read now: Vue removes the leaving row just before it inserts the new one.
    if (!old?.isConnected) return { enters: !bulk };
    const from = snapshot(old);
    return {
      enters: false,
      resume(row) {
        row.style.overflow = "hidden";
        const animation = row.animate([from, snapshot(row)], {
          duration: 200,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        });
        animation.onfinish = () => (row.style.overflow = "");
      },
    };
  }

  function leave(element: Element, done: () => void) {
    const row = element as HTMLElement;
    // A leaving row takes no focus and is not read.
    row.inert = true;
    if (bulk || disabled() || motion.value === "reduce" || !row.animate) return done();
    // Starts from what is on screen, as the row can still be on its way in.
    const from = snapshot(row);
    row.style.transition = "none";
    row.getAnimations?.().forEach((running) => running.cancel());
    row.style.overflow = "hidden";
    const key = row.dataset.rowKey!;
    leaving.set(key, row);
    const animation = row.animate(
      [
        from,
        {
          height: "0px",
          minHeight: "0px",
          paddingBlockStart: "0px",
          paddingBlockEnd: "0px",
          // Takes back the gap between two rows.
          marginBlockStart: "-0.25rem",
          opacity: 0,
          translate: "none",
          filter: "none",
        },
      ],
      { duration: 160, easing: "cubic-bezier(0.77, 0, 0.175, 1)", fill: "forwards" },
    );
    const finish = () => {
      if (leaving.get(key) === row) leaving.delete(key);
      done();
    };
    animation.onfinish = finish;
    animation.oncancel = finish;
  }

  return { countRows, enterRow, leave };
}

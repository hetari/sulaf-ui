import { usePreferredReducedMotion } from "@vueuse/core";

/** A closed row gives up its height, so the rows below move up with it. */
export function useRowLeave(disabled: () => boolean | undefined) {
  const motion = usePreferredReducedMotion();

  return (element: Element, done: () => void) => {
    const row = element as HTMLElement;
    // A leaving row takes no focus and is not read.
    row.inert = true;
    if (disabled() || motion.value === "reduce" || !row.animate) return done();
    row.style.overflow = "hidden";
    const animation = row.animate(
      [
        { height: `${row.offsetHeight}px`, minHeight: "0px", opacity: 1 },
        {
          height: "0px",
          minHeight: "0px",
          paddingBlock: "0px",
          // Takes back the gap between two rows.
          marginBlockStart: "-0.25rem",
          opacity: 0,
        },
      ],
      { duration: 160, easing: "cubic-bezier(0.77, 0, 0.175, 1)", fill: "forwards" },
    );
    animation.onfinish = done;
    animation.oncancel = done;
  };
}

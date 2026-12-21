/** Enter, exit, fade. Fast start, soft landing. */
export const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Something already on screen that moves to another place. */
export const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";

/** How long rows glide after a sort. */
export const SETTLE_MS = 240;

/** Above this many rows on screen, they jump to their new places. */
export const MAX_GLIDING_ROWS = 40;

/**
 * Motion classes for the menus, popovers and dialogs, which shadcn-vue animates itself.
 * They leave faster than they enter, and take no clicks on the way out. With reduced motion only
 * the fade stays. `disableAnimation` removes all of it.
 */
export const popupMotion = (disableAnimation?: boolean) =>
  disableAnimation
    ? "animate-none!"
    : // `!` because Reka sets `pointer-events` in the style of a modal popup.
      "animation-duration-160 ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animation-duration-120 data-[state=closed]:pointer-events-none! motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]!";

/** Marks a cell that changed while the user looked elsewhere: a paste, an undo, or live data. */
export function flashCell(cell: Element) {
  // A second change starts again instead of adding to the first one.
  for (const animation of cell.getAnimations?.() ?? []) {
    if (animation.id === "flash") animation.cancel();
  }
  // Mixed with the background, so a pinned cell stays solid over the cells that scroll under it.
  cell.animate?.(
    {
      backgroundColor: [
        "color-mix(in oklab, var(--primary) 25%, var(--background))",
        "var(--background)",
      ],
    },
    { id: "flash", duration: 600, easing: EASE_OUT },
  );
}

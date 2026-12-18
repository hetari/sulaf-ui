/** Enter, exit, fade. Fast start, soft landing. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** One timing for the reorder, the keyboard move and the drop, so the board moves as one piece. */
export const MOVE = { duration: 200, easing: `cubic-bezier(${EASE_OUT.join(", ")})` };

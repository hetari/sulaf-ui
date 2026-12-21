/** Enter, exit, fade. Fast start, soft landing. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Press, and small marks that answer a press. */
export const SPRING_PRESS = { type: "spring", stiffness: 500, damping: 30, mass: 0.6 } as const;

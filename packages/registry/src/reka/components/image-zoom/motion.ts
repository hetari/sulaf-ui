/** Enter, exit, fade. Fast start, soft landing. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** Something already on screen that moves to another place. */
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
/** Modals and panels that enter. It has no bounce, and turns around with its speed. */
export const SPRING_PANEL = { type: "spring", stiffness: 420, damping: 40, mass: 0.5 } as const;
/** The backdrop and what fades with it. It leaves faster than it enters. */
export const FADE_IN = { duration: 0.2, ease: EASE_OUT } as const;
export const FADE_OUT = { duration: 0.18, ease: EASE_OUT } as const;

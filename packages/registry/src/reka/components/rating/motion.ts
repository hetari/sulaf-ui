const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

/** The chosen icons dip and pop one after another, from the first to the chosen one. */
export function popRating(icons: Element[]) {
  icons.forEach((icon, index) => {
    // A second click starts again instead of adding to the first one.
    icon.getAnimations?.().forEach((animation) => animation.cancel());
    // The easing is on the keyframes, so each step eases. On the whole timeline, the dip is too short to see.
    icon.animate?.(
      { scale: [1, 0.8, 1.15, 1], easing: EASE_OUT },
      { duration: 320, delay: Math.min(index * 35, 280) },
    );
  });
}

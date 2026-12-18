import type { CubicBezierPoints } from "@vueuse/core";

/** Fast start, soft landing, so a press on the dial gets an answer at once. */
export const EASE_OUT: CubicBezierPoints = [0.16, 1, 0.3, 1];

/** The glide of a thumb and its arc to a new value. */
export const GLIDE = { duration: 220, easing: EASE_OUT };

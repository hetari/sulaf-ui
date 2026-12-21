import type { SwapAnimation } from "./types";

/** The transition classes of one part. `shown` is the state that the part moves to. */
export function swapTransition(animation: SwapAnimation, shown: boolean) {
  // The two faces are one card, so they turn together with the same time and curve.
  // Each face hides its own back, so the flip needs no fade.
  if (animation === "flip") {
    return "transition-opacity duration-400 ease-[cubic-bezier(0.77,0,0.175,1)] motion-safe:transition-transform";
  }
  return [
    "transition-opacity ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[opacity,rotate,scale,filter]",
    // The old part leaves faster than the new one enters.
    shown ? "duration-250" : "duration-150",
  ];
}

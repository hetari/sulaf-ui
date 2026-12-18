import { usePreferredReducedMotion } from "@vueuse/core";
import type { Ref } from "vue";

/** Fast start, soft landing. */
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

export type CommandStackEnterOptions = {
  /** Where the element slides in from, in px. Positive is the end side, also in RTL. */
  x?: number;
  scale?: number;
};

/**
 * Returns the one entrance that all parts share. The browser runs it, so the new content is
 * usable from the first frame. Reduced motion keeps only the fade.
 */
export function useCommandStackMotion(disableAnimation: Ref<boolean | undefined>) {
  const reducedMotion = usePreferredReducedMotion();

  return function enter(
    element: Element | null | undefined,
    { x = 0, scale = 1 }: CommandStackEnterOptions = {},
  ) {
    if (disableAnimation.value || !element?.animate) return;

    const keyframes: PropertyIndexedKeyframes = { opacity: [0, 1] };
    if (reducedMotion.value !== "reduce" && (x || scale !== 1)) {
      const offset = getComputedStyle(element).direction === "rtl" ? -x : x;
      keyframes.transform = [`translateX(${offset}px) scale(${scale})`, "none"];
    }
    element.animate(keyframes, { duration: 200, easing: EASE_OUT });
  };
}

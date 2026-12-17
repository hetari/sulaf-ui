import { usePreferredReducedMotion } from "@vueuse/core";
import { toValue, watch } from "vue";
import type { MaybeRefOrGetter } from "vue";

import type { TourScrollOffset } from "./types";

/**
 * Scrolls the page when an element is not fully in view, and leaves room around it.
 * The scroll is smooth, unless the user asks for less motion.
 */
export function useTourScroll(
  element: MaybeRefOrGetter<HTMLElement | null>,
  enabled: MaybeRefOrGetter<boolean>,
  options: {
    behavior?: MaybeRefOrGetter<ScrollBehavior | undefined>;
    offset?: MaybeRefOrGetter<TourScrollOffset | undefined>;
  } = {},
) {
  const motion = usePreferredReducedMotion();

  watch(
    [() => toValue(element), () => toValue(enabled)],
    ([target, on]) => {
      if (!target || !on) return;

      const space = { top: 100, bottom: 100, left: 0, right: 0, ...toValue(options.offset) };
      const rect = target.getBoundingClientRect();
      const visible =
        rect.top >= space.top &&
        rect.bottom <= window.innerHeight - space.bottom &&
        rect.left >= space.left &&
        rect.right <= window.innerWidth - space.right;
      if (visible) return;

      window.scrollTo({
        top: Math.max(0, rect.top + window.scrollY - space.top),
        behavior: toValue(options.behavior) ?? (motion.value === "reduce" ? "auto" : "smooth"),
      });
    },
    { flush: "post" },
  );
}

import { usePreferredReducedMotion } from "@vueuse/core";
import { toValue, watch } from "vue";
import type { MaybeRefOrGetter } from "vue";

/** True when the window and every scroll container show the whole element. */
function isFullyVisible(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  let top = 0;
  let left = 0;
  let bottom = window.innerHeight;
  let right = window.innerWidth;

  let parent = element.parentElement;
  while (parent && parent !== document.body && parent !== document.documentElement) {
    const { overflowX, overflowY } = window.getComputedStyle(parent);
    if ([overflowX, overflowY].some((overflow) => overflow && overflow !== "visible")) {
      const clip = parent.getBoundingClientRect();
      top = Math.max(top, clip.top);
      left = Math.max(left, clip.left);
      bottom = Math.min(bottom, clip.bottom);
      right = Math.min(right, clip.right);
    }
    parent = parent.parentElement;
  }

  return box.top >= top && box.left >= left && box.bottom <= bottom && box.right <= right;
}

/** Scrolls an element into view when it is not fully visible. */
export function useTourScroll(
  element: MaybeRefOrGetter<HTMLElement | null>,
  enabled: MaybeRefOrGetter<boolean>,
) {
  const motion = usePreferredReducedMotion();

  watch(
    [() => toValue(element), () => toValue(enabled)],
    ([target, on]) => {
      if (!target || !on) return;
      if (isFullyVisible(target)) return;
      target.scrollIntoView({
        block: "center",
        inline: "nearest",
        behavior: motion.value === "reduce" ? "auto" : "smooth",
      });
    },
    { flush: "post" },
  );
}

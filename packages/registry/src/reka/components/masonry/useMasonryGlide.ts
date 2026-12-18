import { watch } from "vue";
import type { Ref } from "vue";

import type { MasonryItemContext } from "./context";
import { EASE_OUT } from "./motion";

/**
 * Slides an item from its old place to its new one. The layout puts the item in its new place at
 * once, and only `translate` is animated, so the browser does not lay out the page every frame.
 */
export function useMasonryGlide(
  element: Ref<HTMLElement | undefined>,
  { left, top }: Pick<MasonryItemContext, "left" | "top">,
  animated: Ref<boolean>,
) {
  let glide: Animation | undefined;
  // Distance in pixels from the new place to where the glide starts.
  let start = { x: 0, y: 0 };

  watch(
    [left, top],
    ([newLeft, newTop], [oldLeft, oldTop]) => {
      // The part of a glide that is still to go, so an interrupted one turns without a jump.
      const rest = glide ? 1 - (glide.effect?.getComputedTiming().progress ?? 1) : 0;
      glide?.cancel();
      glide = undefined;

      const node = element.value;
      if (!node || !animated.value) return;
      // A new item has no old place.
      if (newLeft === undefined || newTop === undefined) return;
      if (oldLeft === undefined || oldTop === undefined) return;

      // `left` counts from the right side in RTL.
      const moved = oldLeft - newLeft;
      const x = moved && getComputedStyle(node).direction === "rtl" ? -moved : moved;
      start = { x: x + start.x * rest, y: oldTop - newTop + start.y * rest };

      glide = node.animate(
        { translate: [`${start.x}px ${start.y}px`, "0px 0px"] },
        // Not ease-in-out: an item that grows restarts this often, and a slow start would stall it.
        { duration: 300, easing: `cubic-bezier(${EASE_OUT.join(", ")})` },
      );
    },
    { flush: "post" },
  );
}

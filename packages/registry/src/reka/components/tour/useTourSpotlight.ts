import { autoUpdate } from "@floating-ui/vue";
import { useWindowSize } from "@vueuse/core";
import { computed, shallowRef, toValue, watch } from "vue";
import type { MaybeRefOrGetter } from "vue";

/**
 * Follows an element and builds the area to highlight and the `clip-path` that cuts it out.
 * `autoUpdate` from Floating UI tracks resize, layout shifts, and the scroll of every ancestor.
 */
export function useTourSpotlight(
  element: MaybeRefOrGetter<HTMLElement | null>,
  padding: MaybeRefOrGetter<number>,
) {
  const { width: viewWidth, height: viewHeight } = useWindowSize();
  const box = shallowRef<DOMRect | null>(null);

  watch(
    () => toValue(element),
    (target, _, onCleanup) => {
      if (!target) {
        box.value = null;
        return;
      }
      const update = () => {
        const next = target.getBoundingClientRect();
        const last = box.value;
        // Layout observers fire often. Only a real move should redraw the overlay.
        if (
          last &&
          last.left === next.left &&
          last.top === next.top &&
          last.width === next.width &&
          last.height === next.height
        )
          return;
        box.value = next;
      };
      onCleanup(autoUpdate(target, target, update, { animationFrame: false }));
    },
    { immediate: true, flush: "post" },
  );

  // The box is cut to the viewport, so the hole never leaves the screen.
  const rect = computed(() => {
    if (!box.value) return null;
    const space = toValue(padding);
    const x = Math.max(0, box.value.left - space);
    const y = Math.max(0, box.value.top - space);
    return {
      x,
      y,
      width: Math.min(viewWidth.value - x, box.value.width + space * 2),
      height: Math.min(viewHeight.value - y, box.value.height + space * 2),
    };
  });

  // The outer box and the hole are one path, so the hole stays clear.
  const clipPath = computed(() => {
    const area = rect.value;
    if (!area) return undefined;
    const { x, y } = area;
    const right = x + area.width;
    const bottom = y + area.height;
    return `polygon(0% 0%, 0% 100%, ${x}px 100%, ${x}px ${y}px, ${right}px ${y}px, ${right}px ${bottom}px, ${x}px ${bottom}px, ${x}px 100%, 100% 100%, 100% 0%)`;
  });

  return { rect, clipPath };
}

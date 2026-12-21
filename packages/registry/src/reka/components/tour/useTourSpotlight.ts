import { autoUpdate } from "@floating-ui/vue";
import { transition, useWindowSize } from "@vueuse/core";
import { computed, shallowRef, toValue, watch } from "vue";
import type { MaybeRefOrGetter } from "vue";

import { EASE_IN_OUT, GLIDE_DURATION } from "./motion";

type Area = { x: number; y: number; width: number; height: number };

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

/** The middle of an area. The hole opens from it and closes on it. */
const middle = ({ x, y, width, height }: Area): Area => ({
  x: x + width / 2,
  y: y + height / 2,
  width: 0,
  height: 0,
});

/**
 * Follows an element and builds the area to highlight and the `clip-path` that cuts it out.
 * `autoUpdate` from Floating UI tracks resize, layout shifts, and the scroll of every ancestor.
 * With `animated`, the area glides from one element to the next. With no element, it closes.
 * When `enabled` turns off, the area stays where it was, so the overlay can fade out.
 */
export function useTourSpotlight(
  element: MaybeRefOrGetter<HTMLElement | null>,
  enabled: MaybeRefOrGetter<boolean>,
  padding: MaybeRefOrGetter<number>,
  animated: MaybeRefOrGetter<boolean> = false,
) {
  const { width: viewWidth, height: viewHeight } = useWindowSize();
  const box = shallowRef<DOMRect | null>(null);
  // Where the hole closes, while it does.
  const closing = shallowRef<Area | null>(null);

  // The glide mixes the old area with the live one, so a page that scrolls is still followed.
  const from = shallowRef<Area | null>(null);
  const progress = shallowRef(1);
  let run = 0;
  async function glide(start: Area | null) {
    const id = ++run;
    from.value = start;
    if (!start) return;
    await transition(progress, 0, 1, {
      duration: GLIDE_DURATION,
      easing: [...EASE_IN_OUT],
      // A newer step takes over from where this one is.
      abort: () => id !== run,
    });
    if (id === run) closing.value = null;
  }

  // The box is cut to the viewport, so the hole never leaves the screen.
  const live = computed<Area | null>(() => {
    if (!box.value) return closing.value;
    const space = toValue(padding);
    const x = clamp(box.value.left - space, viewWidth.value);
    const y = clamp(box.value.top - space, viewHeight.value);
    return {
      x,
      y,
      width: clamp(box.value.right + space, viewWidth.value) - x,
      height: clamp(box.value.bottom + space, viewHeight.value) - y,
    };
  });

  const rect = computed(() => {
    const start = from.value;
    const end = live.value;
    if (!start || !end || progress.value === 1) return end;
    const mix = (key: keyof Area) => start[key] + (end[key] - start[key]) * progress.value;
    return { x: mix("x"), y: mix("y"), width: mix("width"), height: mix("height") };
  });

  watch(
    [() => toValue(element), () => toValue(enabled)] as const,
    ([target, on], [, wasOn], onCleanup) => {
      if (!on) return;
      const moves = Boolean(wasOn) && toValue(animated);
      // Read before the new element is measured: this is the area still on screen.
      const start = moves ? rect.value : null;
      if (!target) {
        closing.value = start && middle(start);
        box.value = null;
        void glide(start);
        return;
      }
      closing.value = null;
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
      // `autoUpdate` has measured the new element by now.
      void glide(start ?? (moves && live.value ? middle(live.value) : null));
    },
    { immediate: true, flush: "post" },
  );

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

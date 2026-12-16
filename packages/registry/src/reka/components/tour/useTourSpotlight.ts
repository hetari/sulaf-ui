import { useElementBounding, useWindowSize } from "@vueuse/core";
import { computed, toValue } from "vue";
import type { MaybeRefOrGetter } from "vue";

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

/** Follows an element and builds the area to highlight and the `clip-path` that cuts it out. */
export function useTourSpotlight(
  element: MaybeRefOrGetter<HTMLElement | null>,
  padding: MaybeRefOrGetter<number>,
) {
  const { left, top, width, height } = useElementBounding(element);
  const { width: viewWidth, height: viewHeight } = useWindowSize();

  const rect = computed(() => {
    if (!toValue(element)) return null;
    const space = toValue(padding);
    return {
      x: left.value - space,
      y: top.value - space,
      width: width.value + space * 2,
      height: height.value + space * 2,
    };
  });

  // The outer box and the hole are one path, so the hole stays clear.
  const clipPath = computed(() => {
    const area = rect.value;
    if (!area) return undefined;
    const x1 = clamp(area.x, viewWidth.value);
    const y1 = clamp(area.y, viewHeight.value);
    const x2 = clamp(area.x + area.width, viewWidth.value);
    const y2 = clamp(area.y + area.height, viewHeight.value);
    return `polygon(0% 0%, 0% 100%, ${x1}px 100%, ${x1}px ${y1}px, ${x2}px ${y1}px, ${x2}px ${y2}px, ${x1}px ${y2}px, ${x1}px 100%, 100% 100%, 100% 0%)`;
  });

  return { rect, clipPath };
}

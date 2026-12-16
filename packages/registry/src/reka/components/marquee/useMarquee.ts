import {
  unrefElement,
  useElementHover,
  useElementSize,
  usePreferredReducedMotion,
  useRafFn,
  useTransition,
} from "@vueuse/core";
import { computed, toValue } from "vue";
import type { ComponentPublicInstance, MaybeRefOrGetter, Ref } from "vue";

import type { MarqueeOrientation } from "./types";

export interface UseMarqueeOptions {
  orientation: MaybeRefOrGetter<MarqueeOrientation>;
  speed: MaybeRefOrGetter<number>;
  gap: MaybeRefOrGetter<number>;
  reverse: MaybeRefOrGetter<boolean | undefined>;
  paused: MaybeRefOrGetter<boolean | undefined>;
  pauseOnHover: MaybeRefOrGetter<boolean | undefined>;
  /** Milliseconds to speed up or slow down. */
  easing?: MaybeRefOrGetter<number>;
}

/**
 * Counts the copies of the content that fill the root, and moves them.
 * The move is a frame loop, so a pause can slow down instead of stopping at once.
 * It writes the distance to `--marquee-offset` on the root. Until the client measures,
 * it returns 2 copies and does not move.
 */
export function useMarquee(
  root: Ref<HTMLElement | ComponentPublicInstance | null | undefined>,
  options: UseMarqueeOptions,
) {
  const rootEl = computed(() => unrefElement(root));
  const trackEl = computed(() => rootEl.value?.firstElementChild as HTMLElement | undefined);

  const rootBox = useElementSize(rootEl);
  const trackBox = useElementSize(trackEl);

  const vertical = computed(() => toValue(options.orientation) === "vertical");
  const rootSize = computed(() => (vertical.value ? rootBox.height.value : rootBox.width.value));
  const trackSize = computed(() => (vertical.value ? trackBox.height.value : trackBox.width.value));

  // One lap moves a copy plus one gap.
  const lap = computed(() => trackSize.value + toValue(options.gap));

  const repeat = computed(() =>
    trackSize.value > 0 ? Math.max(2, Math.ceil(rootSize.value / lap.value) + 1) : 2,
  );

  const hovered = useElementHover(rootEl);
  const reducedMotion = usePreferredReducedMotion();

  const target = computed(() => {
    const stop =
      toValue(options.paused) ||
      reducedMotion.value === "reduce" ||
      (toValue(options.pauseOnHover) && hovered.value);
    return stop ? 0 : 1;
  });

  // 0 is stopped, 1 is full speed. It eases between them.
  const rate = useTransition(target, { duration: computed(() => toValue(options.easing) ?? 500) });

  let offset = 0;
  let lastLap = 0;

  useRafFn(({ delta }) => {
    const el = rootEl.value;
    // A stopped marquee still wraps the offset when the content changes size.
    if (!el || lap.value <= 0 || (rate.value === 0 && lap.value === lastLap)) return;
    lastLap = lap.value;

    const direction = toValue(options.reverse) ? -1 : 1;
    offset += direction * toValue(options.speed) * rate.value * (delta / 1000);
    offset = ((offset % lap.value) + lap.value) % lap.value;
    el.style.setProperty("--marquee-offset", `${offset}px`);
  });

  return { repeat };
}

import { useTransition } from "@vueuse/core";
import { computed, nextTick, toValue, watch } from "vue";
import type { MaybeRefOrGetter } from "vue";

import { EASE_OUT } from "./motion";

export interface UseMarqueePlaybackOptions {
  root: MaybeRefOrGetter<HTMLElement | null | undefined>;
  stopped: MaybeRefOrGetter<boolean>;
  /** Time of one lap. A change keeps the content where it is. */
  duration: MaybeRefOrGetter<string | undefined>;
  /** Number of copies. New copies join the running loop in step. */
  repeat: MaybeRefOrGetter<number>;
}

/**
 * Eases the CSS loop in and out of a stop, and keeps all copies in step. `marquee.css` owns the
 * loop, so with animation off or reduced motion there is nothing here to play.
 */
export function useMarqueePlayback(options: UseMarqueePlaybackOptions) {
  const rate = useTransition(() => (toValue(options.stopped) ? 0 : 1), {
    duration: 500,
    easing: [...EASE_OUT],
  });

  // While this is true, the CSS pause waits for the loop to slow down.
  const slowing = computed(() => toValue(options.stopped) && rate.value > 0);

  function getLoops() {
    const tracks = Array.from(toValue(options.root)?.children ?? []);
    // jsdom has no `getAnimations`, and a test of a page with a marquee must not fail on it.
    return tracks.flatMap((track) => track.getAnimations?.() ?? []);
  }

  watch(rate, (value) => {
    for (const loop of getLoops()) loop.playbackRate = value;
  });

  watch([() => toValue(options.duration), () => toValue(options.repeat)], async () => {
    const before = getLoops()[0];
    const laps = before ? Number(before.currentTime ?? 0) / getLapTime(before) : 0;

    // Wait for the new duration and copies to be in the DOM.
    await nextTick();
    const [first, ...copies] = getLoops();
    if (!first) return;

    first.currentTime = laps * getLapTime(first);
    for (const copy of copies) {
      copy.playbackRate = rate.value;
      // A shared start time is exact. A stopped loop has none that counts, so copy its position.
      if (rate.value > 0 && first.startTime !== null) copy.startTime = first.startTime;
      else copy.currentTime = first.currentTime;
    }
  });

  return { slowing };
}

function getLapTime(loop: Animation) {
  return Number(loop.effect?.getComputedTiming().duration);
}

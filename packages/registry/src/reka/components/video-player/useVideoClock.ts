import { usePreferredReducedMotion, useRafFn, watchImmediate } from "@vueuse/core";
import { shallowRef } from "vue";

import type { VideoPlayerContext } from "./context";

const easeOut = (progress: number) => 1 - (1 - progress) ** 4;

/**
 * The time to draw on the seek bar. It moves every frame while the media plays, because
 * `timeupdate` fires only four times a second. A jump glides from the old place to the new one.
 */
export function useVideoClock(player: VideoPlayerContext, dragging: () => number | null) {
  const time = shallowRef(0);
  const reduced = usePreferredReducedMotion();
  let glide: { from: number; start: number; length: number } | null = null;
  let last = 0;

  const media = () =>
    player.container.value?.querySelector<HTMLMediaElement>("[data-slot='video-player-video']");

  const { pause, resume } = useRafFn(
    ({ timestamp }) => {
      const held = dragging();
      const target = held ?? media()?.currentTime ?? player.currentTime.value;
      const still = player.disableAnimation.value || reduced.value === "reduce";
      if (held === null && !still && Math.abs(target - last) > 1) {
        const share = Math.abs(target - last) / (player.duration.value || 1);
        glide = { from: time.value, start: timestamp, length: 160 + 120 * Math.min(share, 1) };
      }
      if (held !== null) glide = null;
      last = target;

      if (glide) {
        const progress = Math.min(Math.max((timestamp - glide.start) / glide.length, 0), 1);
        time.value = glide.from + (target - glide.from) * easeOut(progress);
        if (progress === 1) glide = null;
      } else time.value = target;

      if (!glide && held === null && player.paused.value) pause();
    },
    { immediate: false },
  );

  // Paused media needs a frame only after it moves.
  watchImmediate([player.paused, player.currentTime, player.duration, dragging], resume);

  return time;
}

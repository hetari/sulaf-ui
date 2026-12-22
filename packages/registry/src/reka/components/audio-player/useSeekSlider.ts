import { transition, useEventListener, usePreferredReducedMotion } from "@vueuse/core";
import { computed, ref, shallowRef, watch } from "vue";

import type { AudioPlayerContext } from "./context";

/** A press that jumps more than this many seconds glides. Keys and playback do not. */
const GLIDE_FROM = 1.5;

/** Pauses while the pointer scrubs, and plays again after. */
export function useScrubPause(player: AudioPlayerContext) {
  let resume = false;
  return {
    start() {
      if (!player.playing.value) return;
      resume = true;
      player.pause();
    },
    end() {
      if (resume && player.currentTime.value < player.duration.value - 0.05) player.play();
      resume = false;
    },
  };
}

/**
 * The logic of a seek slider: a jump glides, a drag holds the audio and seeks when you let go,
 * and a mouse over it gives the place it points at.
 */
export function useSeekSlider(player: AudioPlayerContext) {
  const dragging = ref<number | null>(null);
  /** Where the pointer is, from 0 to 1, or `null` when it is away. */
  const hover = ref<number | null>(null);
  const reduced = usePreferredReducedMotion();
  const scrub = useScrubPause(player);
  const shown = shallowRef(player.currentTime.value);
  let glide = 0;
  let gliding = false;
  let downAt: number | null = null;
  let moved = false;

  watch(
    () => dragging.value ?? player.currentTime.value,
    (to, from) => {
      const pressed = dragging.value !== null && !moved;
      const still = player.disableAnimation.value || reduced.value === "reduce";
      if (pressed && !still && Math.abs(to - from) > GLIDE_FROM) {
        const id = ++glide;
        gliding = true;
        void transition(shown, shown.value, to, {
          duration: 160,
          easing: [0.16, 1, 0.3, 1],
          abort: () => id !== glide,
        }).then(() => {
          if (id === glide) gliding = false;
        });
      } else if (!gliding || moved) {
        glide++;
        gliding = false;
        shown.value = to;
      }
    },
  );

  function fractionAt(event: PointerEvent) {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    return box.width ? Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1) : 0;
  }

  function release() {
    if (downAt === null) return;
    downAt = null;
    moved = false;
    if (dragging.value !== null) player.seek(dragging.value);
    dragging.value = null;
    scrub.end();
  }
  useEventListener(["pointerup", "pointercancel"], release);

  return {
    /** The time the slider holds. */
    value: computed(() => dragging.value ?? shown.value),
    hover,
    /** Call on `pointerdown`, before the slider reads it. */
    onPointerDown(event: PointerEvent) {
      if (event.button !== 0) return;
      downAt = event.clientX;
      moved = false;
    },
    /** Call on `pointermove`: starts the scrub and moves `hover`. */
    onPointerMove(event: PointerEvent) {
      if (downAt !== null && Math.abs(event.clientX - downAt) > 3) moved = true;
      const scrubbing = downAt !== null && moved;
      if (scrubbing) scrub.start();
      // A finger has no hover, so it only shows the place while it drags.
      if (event.pointerType !== "touch" || scrubbing) hover.value = fractionAt(event);
    },
    /** Call on `pointerleave`. */
    onPointerLeave() {
      hover.value = null;
    },
    /** Call on `update:modelValue` of the slider. */
    onUpdate(values: number[] | undefined) {
      const next = values?.[0];
      if (next === undefined) return;
      // Keys jump at once. A held pointer waits until you let go.
      if (downAt === null) player.seek(next);
      else dragging.value = next;
    },
  };
}

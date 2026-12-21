import { useTimeoutFn } from "@vueuse/core";
import { shallowRef } from "vue";

/** Milliseconds. */
const OPEN_DELAY = 250;
/** Milliseconds. Enough to move the pointer from a cell onto its tooltip. */
const CLOSE_DELAY = 100;
/** Milliseconds. A cell that is entered this soon after a tooltip closed opens at once. */
const SKIP_DELAY = 300;

/** Which cell shows the tooltip. Only that cell mounts one, so a heatmap never has more. */
export function useHeatmapTooltip() {
  const activeKey = shallowRef<string>();
  const delay = shallowRef(0);
  // `false` only for the first tooltip of a pointer. Keyboard focus and the next cell do not animate.
  const isInstant = shallowRef(true);
  let closedAt = 0;

  function set(key?: string) {
    if (activeKey.value && !key) closedAt = Date.now();
    activeKey.value = key;
  }

  const { start, stop } = useTimeoutFn(set, delay, { immediate: false });

  function schedule(milliseconds: number, key?: string) {
    stop();
    delay.value = milliseconds;
    start(key);
  }

  /** Opens at once, as for keyboard focus. */
  function show(key: string) {
    stop();
    isInstant.value = true;
    set(key);
  }

  /** Closes at once. */
  function hide() {
    stop();
    set();
  }

  return {
    activeKey,
    isInstant,
    show,
    hide,
    /** The pointer is on a cell. */
    enter(key: string) {
      if (activeKey.value || Date.now() - closedAt < SKIP_DELAY) show(key);
      else {
        isInstant.value = false;
        schedule(OPEN_DELAY, key);
      }
    },
    /** The pointer left a cell or the tooltip. */
    leave: () => schedule(CLOSE_DELAY),
    /** The pointer is on the tooltip, so it stays open. */
    keep: stop,
  };
}

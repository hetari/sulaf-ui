import { tryOnMounted, useIntervalFn } from "@vueuse/core";
import type { MaybeRefOrGetter } from "vue";
import { computed, shallowRef, toValue, watch } from "vue";

import type { TimerUnitName } from "./types";

// Largest first.
const SIZES: [TimerUnitName, number][] = [
  ["days", 86_400_000],
  ["hours", 3_600_000],
  ["minutes", 60_000],
  ["seconds", 1000],
  ["milliseconds", 1],
];

/** The options of `useTimer`. */
export type UseTimerOptions = {
  /** Counts down from this many milliseconds. Without `duration` and `until`, it counts up. */
  duration?: MaybeRefOrGetter<number | undefined>;
  /** Counts down to this date. */
  until?: MaybeRefOrGetter<Date | number | string | undefined>;
  /** Starts on mount, and again when `duration` changes. */
  autoStart?: boolean;
  /** The units to count in. */
  units: MaybeRefOrGetter<TimerUnitName[]>;
  /** Called on start and on resume. */
  onStart?: (elapsed: number) => void;
  /** Called on pause. */
  onPause?: (elapsed: number) => void;
  /** Called on reset. */
  onReset?: () => void;
  /** Called when a countdown reaches zero. */
  onComplete?: () => void;
};

/** A countdown or a stopwatch. The time comes from the clock, so it does not drift. */
export function useTimer(options: UseTimerOptions) {
  // Undefined on the server and before the first tick, so that both render the same HTML.
  const now = shallowRef<number>();
  const startedAt = shallowRef<number>();
  const banked = shallowRef(0);

  const duration = computed(() => toValue(options.duration));
  const until = computed(() => {
    const date = toValue(options.until);
    return date === undefined ? undefined : new Date(date).getTime();
  });
  const dated = computed(() => until.value !== undefined);
  const units = computed(() =>
    SIZES.map(([unit]) => unit).filter((unit) => toValue(options.units).includes(unit)),
  );

  const elapsed = computed(() => {
    const live = startedAt.value === undefined ? 0 : (now.value ?? 0) - startedAt.value;
    return Math.min(banked.value + live, duration.value ?? Infinity);
  });

  // Undefined for a stopwatch, and for a date before the client knows the time.
  const remaining = computed(() => {
    if (until.value !== undefined) {
      return now.value === undefined ? undefined : Math.max(0, until.value - now.value);
    }
    return duration.value === undefined ? undefined : duration.value - elapsed.value;
  });
  const completed = computed(() => remaining.value !== undefined && remaining.value <= 0);
  const running = computed(
    () => !completed.value && (dated.value ? now.value : startedAt.value) !== undefined,
  );
  const ready = computed(() => !dated.value || now.value !== undefined);

  const values = computed(() => {
    const smallest = SIZES.filter(([unit]) => units.value.includes(unit)).at(-1)?.[1] ?? 1;
    // A countdown rounds up, so it shows zero only when it is done.
    const countsDown = dated.value || duration.value !== undefined;
    const round = countsDown ? Math.ceil : Math.floor;

    let rest = round((remaining.value ?? elapsed.value) / smallest) * smallest;
    return Object.fromEntries(
      SIZES.map(([unit, size]) => {
        const value = Math.floor(rest / size);
        // Only a shown unit takes its part, so a hidden one does not lose time.
        if (units.value.includes(unit)) rest -= value * size;
        return [unit, value];
      }),
    ) as Record<TimerUnitName, number>;
  });

  const { pause: stopTicking, resume: startTicking } = useIntervalFn(
    () => (now.value = Date.now()),
    16,
    { immediate: false },
  );

  function start() {
    if (dated.value || running.value) return;
    if (completed.value) banked.value = 0;
    now.value = Date.now();
    startedAt.value = now.value;
    options.onStart?.(elapsed.value);
  }

  function pause() {
    if (dated.value || !running.value) return;
    now.value = Date.now();
    banked.value = elapsed.value;
    startedAt.value = undefined;
    options.onPause?.(banked.value);
  }

  function reset() {
    if (dated.value) return;
    banked.value = 0;
    startedAt.value = undefined;
    options.onReset?.();
  }

  watch(running, (value) => (value ? startTicking() : stopTicking()));

  watch(completed, (done) => done && options.onComplete?.());

  // `sync` resets first, so a shorter `duration` does not fire `onComplete` for the old run.
  watch(
    [duration, until],
    () => {
      banked.value = 0;
      startedAt.value = undefined;
      if (dated.value) now.value = Date.now();
      else if (options.autoStart) start();
    },
    { flush: "sync" },
  );

  tryOnMounted(() => {
    if (dated.value) now.value = Date.now();
    else if (options.autoStart) start();
  });

  return { units, values, elapsed, running, completed, dated, ready, start, pause, reset };
}

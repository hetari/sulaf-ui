import { transition, tryOnScopeDispose, usePreferredReducedMotion } from "@vueuse/core";
import {
  type MaybeRefOrGetter,
  type Ref,
  computed,
  nextTick,
  ref,
  shallowRef,
  toValue,
  watch,
} from "vue";

import { GLIDE } from "./motion";

/** Values to draw: they glide to a new value, along the dial, instead of jumping there. */
export function useGlide(values: Ref<number[]>, disabled: MaybeRefOrGetter<boolean | undefined>) {
  const reducedMotion = usePreferredReducedMotion();
  const animated = computed(() => !toValue(disabled) && reducedMotion.value !== "reduce");

  // The distance to each value shrinks, not the value itself. So a drag that starts during a
  // glide moves the thumb at once, and the rest of the distance closes on time.
  const distances = shallowRef<number[]>([]);
  const remaining = ref(0);
  const getDrawn = (items: number[]) =>
    items.map((value, i) => value + (distances.value[i] ?? 0) * remaining.value);
  const drawnValues = computed(() => (animated.value ? getDrawn(values.value) : values.value));

  let run = 0;
  let skip = false;

  /** Draws the change just made at once. Call it after the change, in the same tick. */
  function skipGlide() {
    skip = true;
    void nextTick(() => (skip = false));
  }

  watch(values, (next, previous) => {
    if (next.length !== previous.length) distances.value = [];
    else if (animated.value && !skip && String(next) !== String(previous)) {
      // Start from where the thumbs are now, also in the middle of a glide.
      distances.value = getDrawn(previous).map((value, i) => value - next[i]!);
      const id = ++run;
      void transition(remaining, 1, 0, { ...GLIDE, abort: () => id !== run });
    }
  });
  tryOnScopeDispose(() => run++);

  return { drawnValues, skipGlide };
}

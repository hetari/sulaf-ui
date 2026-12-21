import { isClient, unrefElement, useMutationObserver, watchImmediate } from "@vueuse/core";
import { shallowRef, toValue } from "vue";
import type { MaybeRefOrGetter } from "vue";

import type { TourTarget } from "./types";

/**
 * Finds the element of a step. A selector is looked up again when the page changes,
 * while there is no match, so a target that renders late or is replaced still works.
 */
export function useTourTarget(
  target: MaybeRefOrGetter<TourTarget | undefined>,
  enabled: MaybeRefOrGetter<boolean>,
) {
  const element = shallowRef<HTMLElement | null>(null);

  function resolve() {
    const value = toValue(target);
    const found =
      typeof value === "string"
        ? document.querySelector<HTMLElement>(value)
        : (unrefElement(value) as HTMLElement | undefined);
    element.value = found?.isConnected ? found : null;
  }

  watchImmediate([() => toValue(target), () => toValue(enabled)], () => {
    // Keep the last element when the tour closes, so the step does not jump while it fades out.
    if (isClient && toValue(enabled)) resolve();
  });

  useMutationObserver(
    () => (isClient && toValue(enabled) ? document.body : undefined),
    () => {
      // Nothing to look for when the step has no target, so a busy page costs nothing.
      if (toValue(target) && !element.value?.isConnected) resolve();
    },
    { childList: true, subtree: true },
  );

  return element;
}

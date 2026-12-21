import { createGlobalState, tryOnScopeDispose } from "@vueuse/core";
import { computed, ref, useId } from "vue";

const useStack = createGlobalState(() => ref<string[]>([]));

/**
 * Puts the panel used last on top of the others. The `z-index` stays under 50, so selects and
 * tooltips opened from a panel still show above it.
 */
export function useFloatingPanelStack() {
  const stack = useStack();
  const id = useId();

  const remove = () => (stack.value = stack.value.filter((item) => item !== id));
  function raise() {
    if (stack.value.at(-1) !== id) stack.value = [...stack.value.filter((item) => item !== id), id];
  }
  tryOnScopeDispose(remove);

  const zIndex = computed(() => 40 + Math.min(Math.max(stack.value.indexOf(id), 0), 9));

  return { zIndex, raise };
}

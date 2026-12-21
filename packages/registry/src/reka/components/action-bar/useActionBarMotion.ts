import { usePreferredReducedMotion } from "@vueuse/core";
import { computed, ref, watch } from "vue";
import type { Ref } from "vue";

import { EASE_OUT, SPRING_PANEL } from "./motion";
import type { ActionBarSide } from "./types";

/**
 * The bar rises from its edge and goes back to it. `present` keeps it on screen until the exit ends.
 * A bar that reopens while it leaves turns around where it is. Reduced motion keeps only the fade.
 */
export function useActionBarMotion(
  open: Readonly<Ref<boolean>>,
  side: () => ActionBarSide,
  disableAnimation: () => boolean | undefined,
) {
  const reducedMotion = usePreferredReducedMotion();
  const present = ref(open.value);

  watch(open, (isOpen) => {
    if (isOpen) present.value = true;
    else if (disableAnimation()) present.value = false;
  });

  const hidden = computed(() => {
    if (reducedMotion.value === "reduce") return { opacity: 0 };
    const y = side() === "top" ? "-16px" : "16px";
    return { opacity: 0, transform: `translateY(${y}) scale(0.97)` };
  });

  const target = computed(() => {
    if (disableAnimation()) return undefined;
    if (!open.value) return { ...hidden.value, transition: { duration: 0.16, ease: EASE_OUT } };

    const fade = { duration: 0.18, ease: EASE_OUT };
    if (reducedMotion.value === "reduce") return { opacity: 1, transition: fade };
    return {
      opacity: 1,
      transform: "translateY(0px) scale(1)",
      transition: { opacity: fade, transform: SPRING_PANEL },
    };
  });

  function onAnimationComplete() {
    if (!open.value) present.value = false;
  }

  return { present, hidden, target, onAnimationComplete };
}

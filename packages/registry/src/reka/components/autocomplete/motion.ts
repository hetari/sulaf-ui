import {
  type MaybeComputedElementRef,
  usePreferredReducedMotion,
  useResizeObserver,
} from "@vueuse/core";
import { animate } from "motion-v";

/** Fast start, soft landing. */
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Glides `outer` to its new height when `inner` changes size, so results that load do not make the
 * box jump. `inner` is measured, because its height does not move while `outer` is animated.
 * Height, not a transform: a scale would stretch the text and the border. It runs only when
 * `shouldAnimate` says so, and never with `disableAnimation` or reduced motion.
 */
export function useSmoothHeight(
  inner: MaybeComputedElementRef,
  outer: () => Element | null | undefined,
  shouldAnimate: () => boolean,
) {
  const reducedMotion = usePreferredReducedMotion();
  let height = 0;
  let running: ReturnType<typeof animate> | undefined;

  useResizeObserver(inner, () => {
    const element = outer();
    const wanted = shouldAnimate();
    if (!(element instanceof HTMLElement)) return;

    // A change that arrives mid-way starts from where the box is now.
    const from = running ? element.offsetHeight : height;
    running?.stop();
    running = undefined;
    element.style.height = "";
    height = element.offsetHeight;
    if (!wanted || reducedMotion.value === "reduce" || !from || from === height) return;

    // Set before the next paint, so the new height never flashes.
    element.style.height = `${from}px`;
    const run = animate(
      element,
      { height: [`${from}px`, `${height}px`] },
      { duration: 0.18, ease: EASE_OUT },
    );
    running = run;
    run.then(() => {
      if (running !== run) return;
      running = undefined;
      element.style.height = "";
    });
  });
}

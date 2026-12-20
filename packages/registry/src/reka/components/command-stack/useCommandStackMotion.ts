import {
  type MaybeComputedElementRef,
  usePreferredReducedMotion,
  useResizeObserver,
} from "@vueuse/core";
import { animate } from "motion-v";
import type { Ref } from "vue";

/** Fast start, soft landing. */
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Sideways travel of a page, in px. */
export const PAGE_OFFSET = 12;

export type CommandStackEnterOptions = {
  /** Where the element slides in from, in px. Positive is the end side, also in RTL. */
  x?: number;
  scale?: number;
};

/**
 * Returns the one entrance that all parts share. The new content is usable from the first frame.
 * Reduced motion keeps only the fade.
 */
export function useCommandStackMotion(disableAnimation: Ref<boolean | undefined>) {
  const reducedMotion = usePreferredReducedMotion();

  return function enter(
    element: Element | null | undefined,
    { x = 0, scale = 1 }: CommandStackEnterOptions = {},
  ) {
    if (disableAnimation.value || !(element instanceof HTMLElement)) return;

    const keyframes: { opacity: number[]; transform?: string[] } = { opacity: [0, 1] };
    if (reducedMotion.value !== "reduce" && (x || scale !== 1)) {
      const offset = getComputedStyle(element).direction === "rtl" ? -x : x;
      keyframes.transform = [`translateX(${offset}px) scale(${scale})`, "translateX(0px) scale(1)"];
    }
    // The inline end values would win over the classes, so they are removed.
    animate(element, keyframes, { duration: 0.22, ease: EASE_OUT }).then(() => {
      element.style.opacity = "";
      element.style.transform = "";
    });
  };
}

/**
 * Fades out a copy of the page that closes, while the next one comes in. A copy, because the items
 * of the old page must leave the listbox at once. Call it before the DOM changes.
 */
export function useCommandStackExit(disableAnimation: Ref<boolean | undefined>) {
  const reducedMotion = usePreferredReducedMotion();
  let ghost: HTMLElement | undefined;

  return function leave(
    container: HTMLElement | null | undefined,
    viewport: HTMLElement | null | undefined,
    x: number,
  ) {
    ghost?.remove();
    ghost = undefined;
    if (disableAnimation.value || !container || !viewport?.firstElementChild) return;

    const copy = viewport.firstElementChild.cloneNode(true) as HTMLElement;
    for (const node of [copy, ...copy.querySelectorAll("[id]")]) node.removeAttribute("id");
    // Keeps the scroll position the user saw.
    copy.style.marginTop = `-${viewport.scrollTop}px`;

    const layer = document.createElement("div");
    layer.className = "pointer-events-none absolute inset-0 overflow-hidden";
    layer.dataset.slot = "command-stack-exit";
    layer.setAttribute("aria-hidden", "true");
    layer.inert = true;
    layer.append(copy);
    container.append(layer);
    ghost = layer;

    const keyframes: { opacity: number[]; transform?: string[] } = { opacity: [1, 0] };
    if (reducedMotion.value !== "reduce") {
      const offset = getComputedStyle(container).direction === "rtl" ? -x : x;
      keyframes.transform = ["translateX(0px)", `translateX(${offset}px)`];
    }
    animate(layer, keyframes, { duration: 0.14, ease: EASE_OUT }).then(() => layer.remove());
  };
}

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

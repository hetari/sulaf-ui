import {
  tryOnMounted,
  tryOnScopeDispose,
  usePreferredReducedMotion,
  useScrollLock,
  useWindowSize,
} from "@vueuse/core";
import { animate } from "motion-v";
import { effectScope, nextTick, ref, shallowRef, watch } from "vue";
import type { Ref, ShallowRef } from "vue";

import { zoomFrame } from "./frame";
import { EASE_IN_OUT, FADE_IN, FADE_OUT, SPRING_PANEL } from "./motion";

type Box = { left: number; top: number; width: number; height: number };

const pixels = ({ left, top, width, height }: Box) => ({
  left: `${left}px`,
  top: `${top}px`,
  width: `${width}px`,
  height: `${height}px`,
});

/** Flies one element from its place to the middle of the screen and back. */
export function useImageZoom(options: {
  open: Readonly<Ref<boolean>>;
  /** The element that moves. */
  frame: Readonly<ShallowRef<HTMLElement | null>>;
  /** The element that keeps its place in the page. */
  place: Readonly<ShallowRef<HTMLElement | null>>;
  disableAnimation: () => boolean | undefined;
}) {
  const { open, frame, place } = options;

  /** The backdrop is on screen. */
  const mounted = ref(false);
  /** The element is out of the page. */
  const lifted = ref(false);
  /** The size the page keeps free while the element is away. */
  const gap = shallowRef<Record<string, string>>();

  const viewport = useWindowSize({ includeScrollbar: false });
  const reducedMotion = usePreferredReducedMotion();

  let ratio = 1;
  // Each opening or closing takes a number, so an older one stops when a newer one starts.
  let run = 0;
  let controls: ReturnType<typeof animate> | undefined;
  let unlock: (() => void) | undefined;

  const target = () =>
    zoomFrame(ratio, { width: viewport.width.value, height: viewport.height.value });

  function lock() {
    // A dialog around the image may hold the lock already. It must still hold it afterwards.
    if (unlock || document.body.style.overflow === "hidden") return;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const padding = document.body.style.paddingInlineEnd;
    // The page must not move sideways when its scrollbar goes away.
    if (scrollbar > 0) document.body.style.paddingInlineEnd = `${scrollbar}px`;
    // VueUse reads the page when the lock is made, so one is made for each opening.
    const scope = effectScope(true);
    scope.run(() => (useScrollLock(document.body).value = true));
    unlock = () => {
      scope.stop();
      document.body.style.paddingInlineEnd = padding;
      unlock = undefined;
    };
  }

  async function move(element: HTMLElement, box: Box, leaving: boolean) {
    // Motion remembers where its last animation ended. The page may have scrolled since, or the
    // window changed, so each move says where it starts.
    const now = element.getBoundingClientRect();
    controls?.stop();
    if (options.disableAnimation()) {
      Object.assign(element.style, pixels(box));
      return;
    }
    if (reducedMotion.value === "reduce") {
      // No travel: the image fades out, or fades in at its new place.
      if (!leaving) Object.assign(element.style, pixels(box));
      controls = animate(
        element,
        { opacity: leaving ? [1, 0] : [0, 1] },
        leaving ? FADE_OUT : FADE_IN,
      );
    } else {
      // `width` and `height`, not a scale: a cropped image opens up and is never stretched.
      // The element is out of the flow, so only its own content is laid out again.
      controls = animate(
        element,
        {
          left: [now.left, box.left],
          top: [now.top, box.top],
          width: [now.width, box.width],
          height: [now.height, box.height],
        },
        leaving ? { duration: 0.24, ease: EASE_IN_OUT } : SPRING_PANEL,
      );
    }
    await controls;
  }

  async function show() {
    const id = ++run;
    const element = frame.value;
    if (!element) return;

    if (!lifted.value) {
      lock();
      // Focus returns to the thumbnail on close. Safari does not focus a clicked button, and
      // `defaultOpen` has no button to come from.
      if (document.activeElement === document.body) {
        place.value?.parentElement?.focus({ preventScroll: true });
      }
      const from = element.getBoundingClientRect();
      // A cropped thumbnail opens at the ratio of the file, so the whole image shows.
      const { naturalWidth, naturalHeight } = (element.firstElementChild ?? {}) as HTMLImageElement;
      ratio =
        naturalWidth && naturalHeight
          ? naturalWidth / naturalHeight
          : from.width / from.height || 1;
      gap.value = {
        width: `${from.width}px`,
        maxWidth: "100%",
        aspectRatio: `${from.width} / ${from.height}`,
      };
      mounted.value = true;
      await nextTick();
      if (id !== run) return;
      Object.assign(element.style, pixels(from));
      lifted.value = true;
      await nextTick();
      if (id !== run) return;
    }

    await move(element, target(), false);
  }

  async function hide() {
    const id = ++run;
    const element = frame.value;

    if (lifted.value && element && place.value) {
      await move(element, place.value.getBoundingClientRect(), true);
      if (id !== run) return;
      lifted.value = false;
      controls?.stop();
      element.style.cssText = "";
      await nextTick();
      if (id !== run) return;
    }

    gap.value = undefined;
    mounted.value = false;
    unlock?.();
  }

  watch(open, (value) => (value ? show() : hide()));
  tryOnMounted(() => open.value && show());

  watch([viewport.width, viewport.height], () => {
    if (!open.value || !lifted.value || !frame.value) return;
    controls?.stop();
    // A fade that was cut short must not leave the image faint.
    Object.assign(frame.value.style, pixels(target()), { opacity: "" });
  });

  tryOnScopeDispose(() => {
    run++;
    controls?.stop();
    unlock?.();
  });

  return { mounted, lifted, gap };
}

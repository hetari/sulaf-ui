import Lenis from "lenis";

/**
 * Smooth page scrolling. Off for people who ask for reduced motion.
 * `allowNestedScroll` leaves the wheel to sidebars, menus and other inner scrollers.
 */
export default defineNuxtPlugin(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true });

  return { provide: { lenis } };
});

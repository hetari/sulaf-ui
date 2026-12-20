import Lenis from "lenis";

/** Smooth page scrolling. Off for people who ask for reduced motion. */
export default defineNuxtPlugin(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lenis = new Lenis({ autoRaf: true, anchors: true });

  return { provide: { lenis } };
});

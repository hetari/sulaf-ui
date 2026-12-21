/** Rows fade and rise in, and leave faster than they came. The others slide into the gap. */
export const ROW_TRANSITION = {
  enterFromClass: "translate-y-2 opacity-0 blur-[2px]",
  enterActiveClass:
    "transition-[opacity,translate,filter] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
  leaveActiveClass:
    "absolute w-full transition-[opacity,scale] duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]",
  leaveToClass: "scale-95 opacity-0",
  moveClass: "transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)]",
};

/** A leaving row stays in the DOM, so it must not take clicks or focus. */
export const setInert = (element: Element) => element.setAttribute("inert", "");

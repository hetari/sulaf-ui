/** A saved file grows in, and leaves faster than it came. The others slide into the gap. */
export const CHIP_TRANSITION = {
  enterFromClass: "scale-95 opacity-0",
  enterActiveClass: "transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
  leaveActiveClass: "transition-[opacity,scale] duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]",
  leaveToClass: "scale-95 opacity-0",
  moveClass: "transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)]",
};

/**
 * A leaving chip stays in the DOM, so it must not take clicks or focus. With `lift`, it also
 * leaves the flow where it is, so the others can slide at once.
 */
export function release(element: Element, lift: boolean) {
  const chip = element as HTMLElement;
  chip.setAttribute("inert", "");
  if (!lift) return;
  const { offsetLeft, offsetTop } = chip;
  Object.assign(chip.style, {
    position: "absolute",
    left: `${offsetLeft}px`,
    top: `${offsetTop}px`,
  });
}

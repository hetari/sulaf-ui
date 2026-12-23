/**
 * Motion classes for the shadcn-vue popups, which are teleported and animate on their own.
 * With motion off they open at once. With reduced motion only their fade stays.
 * They leave faster than they enter, and take no clicks on the way out.
 */
export const popupMotion = (disabled: boolean) =>
  disabled
    ? "animate-none!"
    : "animation-duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animation-duration-130 data-[state=closed]:pointer-events-none motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]!";

import type { InlineMediaTransition } from "./types";

const TRANSITION =
  "transition-opacity duration-(--inline-media-duration) ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:transition-[opacity,filter,scale,translate,transform]";

// What an item looks like before it enters and after it leaves. With reduced motion, only the fade stays.
const HIDDEN: Record<InlineMediaTransition, { from: string; to: string }> = {
  blur: {
    from: "opacity-0 motion-safe:scale-125 motion-safe:blur-[0.12em]",
    to: "opacity-0 motion-safe:scale-95 motion-safe:blur-[0.12em]",
  },
  fade: { from: "opacity-0", to: "opacity-0" },
  // One item pushes the other up, so neither needs a fade.
  slide: {
    from: "motion-safe:translate-y-full motion-reduce:opacity-0",
    to: "motion-safe:-translate-y-full motion-reduce:opacity-0",
  },
  flip: {
    from: "motion-safe:-rotate-x-90 motion-reduce:opacity-0",
    to: "motion-safe:rotate-x-90 motion-reduce:opacity-0",
  },
};

/** The classes that Vue's `<Transition>` puts on one item. */
export function inlineMediaTransition(transition: InlineMediaTransition) {
  const { from, to } = HIDDEN[transition];
  // A flip has two halves: the old face turns away, and only then the new one turns in.
  const flip = transition === "flip";
  const half = flip && "motion-safe:duration-[calc(var(--inline-media-duration)/2)]";
  return {
    enterActiveClass: [
      TRANSITION,
      half,
      flip && "motion-safe:delay-[calc(var(--inline-media-duration)/2)]",
    ]
      .filter(Boolean)
      .join(" "),
    enterFromClass: from,
    leaveActiveClass: [TRANSITION, half].filter(Boolean).join(" "),
    leaveToClass: to,
  };
}

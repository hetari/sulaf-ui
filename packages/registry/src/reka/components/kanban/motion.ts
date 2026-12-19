import type { DropAnimationFunction } from "@dnd-kit/dom";
import { DOMRectangle } from "@dnd-kit/dom/utilities";

/** Enter, exit, fade. Fast start, soft landing. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** One timing for the reorder and the keyboard move, so the board moves as one piece. */
export const MOVE = { duration: 200, easing: `cubic-bezier(${EASE_OUT.join(", ")})` };

type Point = { x: number; y: number };

// Critically damped spring with a response of 0.36 s.
const OMEGA = (2 * Math.PI) / 0.36;
const FRAME = 1 / 60;

/** Where the spring is, `t` seconds after it left `offset` from its target at `velocity` px/s. */
function spring(offset: number, velocity: number, t: number) {
  const slope = velocity + OMEGA * offset;
  const decay = Math.exp(-OMEGA * t);
  return {
    offset: (offset + slope * t) * decay,
    velocity: (velocity - OMEGA * slope * t) * decay,
  };
}

/**
 * The drop: the released card or column keeps the pointer's velocity and springs into its place.
 * Feed it the pointer with `move`, then call `release` when the drag ends.
 */
export function createDrop() {
  let samples: (Point & { time: number })[] = [];
  let velocity: Point = { x: 0, y: 0 };

  function reset() {
    samples = [];
    velocity = { x: 0, y: 0 };
  }

  function move(point: Point) {
    const time = performance.now();
    samples = samples.filter((sample) => time - sample.time < 100);
    samples.push({ x: point.x, y: point.y, time });
  }

  function release() {
    const first = samples[0];
    const last = samples.at(-1);
    // A pointer that rested before it lifted has no velocity.
    if (!first || !last || last.time === first.time || performance.now() - last.time > 40) return;
    const seconds = (last.time - first.time) / 1000;
    velocity = { x: (last.x - first.x) / seconds, y: (last.y - first.y) / seconds };
  }

  const animation: DropAnimationFunction = async ({ element, feedbackElement, placeholder }) => {
    const target = placeholder ?? element;
    const overlay = feedbackElement as HTMLElement;
    if (!target.isConnected) return;

    // Read what is on screen before anything changes.
    const [x = 0, y = 0] = getComputedStyle(overlay)
      .translate.split(" ")
      .map((value) => Number.parseFloat(value) || 0);
    const from = overlay.getBoundingClientRect();
    const to = new DOMRectangle(target, { frameTransform: null });
    const offset = {
      x: from.left + from.width / 2 - (to.left + to.width / 2),
      y: from.top + from.height / 2 - (to.top + to.height / 2),
    };
    const end = { x: x - offset.x, y: y - offset.y };

    const keyframes: Keyframe[] = [{ translate: `${x}px ${y}px` }];
    for (let t = FRAME; t < 1.5; t += FRAME) {
      const h = spring(offset.x, velocity.x, t);
      const v = spring(offset.y, velocity.y, t);
      if (
        Math.max(Math.abs(h.offset), Math.abs(v.offset)) < 0.5 &&
        Math.max(Math.abs(h.velocity), Math.abs(v.velocity)) < 30
      ) {
        break;
      }
      keyframes.push({ translate: `${end.x + h.offset}px ${end.y + v.offset}px` });
    }
    keyframes.push({ translate: `${end.x}px ${end.y}px` });

    // dnd-kit's styles hold `translate` until the element is marked as dropping. The mark also
    // lets the overlay's lift settle. Its CSS transition would win over the animation.
    overlay.style.setProperty("--dnd-transition", "none");
    overlay.setAttribute("data-dnd-dropping", "");

    const running = overlay.animate(keyframes, {
      duration: (keyframes.length - 1) * FRAME * 1000,
      fill: "forwards",
    });
    await running.finished.catch(() => {});
    // dnd-kit cleans up in the next microtask, so nothing is painted in between.
    running.cancel();
    overlay.removeAttribute("data-dnd-dropping");
  };

  return { reset, move, release, animation };
}

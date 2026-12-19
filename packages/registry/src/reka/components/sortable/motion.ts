import { configurator } from "@dnd-kit/abstract";
import { PointerActivationConstraints, PointerSensor } from "@dnd-kit/dom";
import type { DropAnimationFunction } from "@dnd-kit/dom";
import { RestrictToElement } from "@dnd-kit/dom/modifiers";
import {
  DOMRectangle,
  getComputedStyles,
  isKeyboardEvent,
  isTextInput,
  parseTranslate,
  showPopover,
} from "@dnd-kit/dom/utilities";

/** Ease-out curve of the list motion. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** One timing for the reorder, the keyboard move and the drop, so the list moves as one piece. */
export const MOVE = { duration: 200, easing: `cubic-bezier(${EASE_OUT.join(", ")})` };

/**
 * A handle drags at once, with touch and pen too: its `touch-action: none` leaves nothing to wait for.
 * The rest repeats the dnd-kit defaults, so that a whole item still lets a finger scroll the page.
 */
export const HandlePointerSensor = PointerSensor.configure({
  activationConstraints(event, source) {
    const { target, pointerType } = event;
    if (source.handle?.contains(target as Node)) return undefined;
    const { Delay, Distance } = PointerActivationConstraints;
    if (pointerType === "touch") return [new Delay({ value: 250, tolerance: 5 })];
    if (isTextInput(target as Element) && !event.defaultPrevented) {
      return [new Delay({ value: 200, tolerance: 0 })];
    }
    return [new Delay({ value: 200, tolerance: 10 }), new Distance({ value: 5 })];
  },
});

/** Past a limit the item follows less and less, and never gets `size` further. */
const rubber = (over: number, size: number) =>
  size && Math.sign(over) * (1 - 1 / ((Math.abs(over) * 0.55) / size + 1)) * size;

/** `RestrictToElement` with a rubber band instead of a wall. Keyboard moves keep the wall. */
class RubberBandElement extends RestrictToElement {
  override apply(operation: Parameters<RestrictToElement["apply"]>[0]) {
    const inside = super.apply(operation);
    const { shape, transform, activatorEvent } = operation;
    if (!shape || isKeyboardEvent(activatorEvent)) return inside;
    const { width, height } = shape.current.boundingRectangle;
    return {
      x: inside.x + rubber(transform.x - inside.x, width),
      y: inside.y + rubber(transform.y - inside.y, height),
    };
  }
}

export const rubberBandTo = configurator(RubberBandElement);

/** Period of the drop spring in seconds. */
const RESPONSE = 0.36;
/** A longer settle blocks the next drag, as dnd-kit starts none until the drop ends. */
const MAX_SETTLE = 600;

/** A drop on a critically damped spring that leaves at the speed of the drag. */
export function createDrop() {
  let samples: { time: number; x: number; y: number }[] = [];

  function velocity(now: number) {
    const last = samples.at(-1);
    // A pointer that rested before the release has no speed.
    if (!last || now - last.time > 40) return { x: 0, y: 0 };
    const first = samples.find((sample) => last.time - sample.time <= 100)!;
    const seconds = (last.time - first.time) / 1000;
    if (!seconds) return { x: 0, y: 0 };
    return { x: (last.x - first.x) / seconds, y: (last.y - first.y) / seconds };
  }

  const animation: DropAnimationFunction = async ({
    element,
    feedbackElement,
    placeholder,
    translate,
  }) => {
    const speed = velocity(performance.now());
    const from = parseTranslate(getComputedStyles(feedbackElement).translate) ?? translate;
    const box = feedbackElement.getBoundingClientRect();
    const { center } = new DOMRectangle(placeholder ?? element);
    // The distance still to travel, from where the item is now.
    const x = box.left + box.width / 2 - center.x;
    const y = box.top + box.height / 2 - center.y;
    if (Math.hypot(x, y) < 0.5) return;

    const omega = (2 * Math.PI) / RESPONSE;
    const spring = (offset: number, v: number, t: number) =>
      (offset + (v + omega * offset) * t) * Math.exp(-omega * t);
    const keyframes: string[] = [];
    let time = 0;
    for (; time < MAX_SETTLE; time += 1000 / 60) {
      const t = time / 1000;
      const dx = spring(x, speed.x, t);
      const dy = spring(y, speed.y, t);
      // Two frames at least, so that a fast release through the slot does not end early.
      if (time > 100 && Math.hypot(dx, dy) < 0.5) break;
      keyframes.push(`${from.x - x + dx}px ${from.y - y + dy}px`);
    }
    keyframes.push(`${from.x - x}px ${from.y - y}px`);

    showPopover(feedbackElement);
    // dnd-kit holds `translate` with `!important` until this attribute is set.
    feedbackElement.setAttribute("data-dnd-dropping", "");
    (feedbackElement as HTMLElement).style.setProperty("--dnd-transition", "none");
    await feedbackElement.animate({ translate: keyframes }, { duration: time, easing: "linear" })
      .finished;
    feedbackElement.removeAttribute("data-dnd-dropping");
  };

  return {
    animation,
    reset() {
      samples = [];
    },
    /** Takes where the item is, after the modifiers. */
    sample({ x, y }: { x: number; y: number }) {
      const time = performance.now();
      samples = [...samples.filter((sample) => time - sample.time <= 100), { time, x, y }];
    },
  };
}

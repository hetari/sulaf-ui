import { cn } from "@sulaf/ui/lib/utils";
import { usePreferredReducedMotion } from "@vueuse/core";
import { ListboxVirtualizer } from "reka-ui";
import {
  Comment,
  Fragment,
  Text,
  TransitionGroup,
  cloneVNode,
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  onBeforeUpdate,
  onUpdated,
} from "vue";
import type { VNode } from "vue";

import { useListboxContext } from "./context";

const MOVE_MS = 400;
const MOVE_EASING = "cubic-bezier(0.65,0,0.25,1)";
const LEAVE_MS = 180;
const STAGGER_MS = 30;
/** The last new row starts no later than this after the first one. */
const MAX_STAGGER_MS = 240;

type Box = { top: number; left: number; width: number; height: number };

// A `v-for` or a `<template>` in the slot gives a fragment. Open it, so each element is one row.
// Two fragments can hold children with the same key, so each child keeps the path to its own.
function flatten(nodes: VNode[] = [], path = ""): { node: VNode; path: string }[] {
  return nodes.flatMap((node, position) => {
    if (node.type === Fragment) {
      const scope = String(node.key ?? `#${position}`);
      return flatten(node.children as VNode[], `${path}${scope}/`);
    }
    if (node.type === Comment) return [];
    if (node.type === Text && !String(node.children).trim()) return [];
    return [{ node, path }];
  });
}

/** A copy that only fades. It is not an option: it takes no focus, no clicks and is not read. */
function ghostOf(row: HTMLElement, box: Box) {
  const ghost = row.cloneNode(true) as HTMLElement;
  for (const element of [ghost, ...ghost.querySelectorAll("*")]) {
    for (const name of ["id", "data-slot", "data-reka-collection-item", "data-highlighted"]) {
      element.removeAttribute(name);
    }
  }
  ghost.inert = true;
  ghost.setAttribute("aria-hidden", "true");
  ghost.setAttribute("role", "presentation");
  Object.assign(ghost.style, {
    position: "absolute",
    margin: "0",
    top: `${box.top}px`,
    left: `${box.left}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
  });
  return ghost;
}

// Moves the rows of the slot when they are added, removed or put in another order. Needs a render
// function: a template cannot loop over slot content.
export default defineComponent({
  name: "ListboxRows",
  props: {
    /** Also animates the height of the element around the rows. */
    resize: Boolean,
  },
  setup(props, { slots }) {
    const { disableAnimation } = useListboxContext();
    const motion = usePreferredReducedMotion();
    const reduced = computed(() => motion.value === "reduce");
    const instance = getCurrentInstance()!;

    // The first child of a fragment is its start anchor, a text node next to the rows.
    const list = () => (instance.proxy?.$el as Node | undefined)?.parentElement;

    // Where each row was before the change. A leaving row has lost its place by the time it leaves.
    const boxes = new Map<Element, Box>();
    let height = 0;
    let entering = 0;
    let keys = new Set<VNode["key"]>();

    onBeforeUpdate(() => {
      boxes.clear();
      entering = 0;
      const parent = list();
      if (disableAnimation.value || reduced.value || !parent) return;
      height = parent.offsetHeight;
      for (const row of parent.children as HTMLCollectionOf<HTMLElement>) {
        const { offsetTop: top, offsetLeft: left, offsetWidth: width, offsetHeight } = row;
        boxes.set(row, { top, left, width, height: offsetHeight });
      }
    });

    onUpdated(() => {
      const parent = list();
      if (!props.resize || !boxes.size || !parent?.animate) return;
      const next = parent.offsetHeight;
      if (next === height) return;
      parent.animate(
        { height: [`${height}px`, `${next}px`], overflow: ["clip", "clip"] },
        { duration: MOVE_MS, easing: MOVE_EASING },
      );
    });

    function leave(element: Element, done: () => void) {
      const row = element as HTMLElement;
      const box = boxes.get(row);
      const parent = row.parentElement;
      if (box && parent && typeof row.animate === "function") {
        const ghost = ghostOf(row, box);
        parent.append(ghost);
        ghost.animate(
          { opacity: [getComputedStyle(row).opacity, "0"], scale: ["1", "0.98"] },
          { duration: LEAVE_MS, easing: "cubic-bezier(0.4,0,1,1)", fill: "forwards" },
        ).onfinish = () => ghost.remove();
      }
      // The row itself goes now, so the keyboard and the focus never land on it.
      done();
    }

    return () => {
      const nodes = slots.default?.() ?? [];
      // Virtual rows mount as the list scrolls. They are not new, so they do not move.
      if (nodes.some((node) => node.type === ListboxVirtualizer)) return nodes;

      const rows = flatten(nodes).map(({ node, path }, index) => {
        return cloneVNode(node, { key: path + String(node.key ?? `@${index}`) });
      });

      const next = new Set(rows.map((row) => row.key));
      // The others start to move only when a removed row has mostly faded.
      const leaving = [...keys].some((key) => !next.has(key));
      keys = next;

      return h(
        TransitionGroup,
        {
          css: !disableAnimation.value,
          moveClass: disableAnimation.value
            ? undefined
            : cn(
                "motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[cubic-bezier(0.65,0,0.25,1)]",
                leaving && "motion-safe:delay-120",
              ),
          enterFromClass: "opacity-0! motion-safe:-translate-y-2 motion-safe:scale-98",
          enterActiveClass:
            "transition-[opacity,translate,scale] duration-150 ease-[cubic-bezier(0.2,0,0,1)] motion-safe:duration-300",
          onBeforeEnter: (element: Element) => {
            if (reduced.value) return;
            // A new row waits for the others to open its space.
            const delay = MOVE_MS / 2 + Math.min(entering++ * STAGGER_MS, MAX_STAGGER_MS);
            (element as HTMLElement).style.transitionDelay = `${delay}ms`;
          },
          onAfterEnter: (element: Element) => {
            (element as HTMLElement).style.transitionDelay = "";
          },
          onLeave: leave,
        },
        { default: () => rows },
      );
    };
  },
});

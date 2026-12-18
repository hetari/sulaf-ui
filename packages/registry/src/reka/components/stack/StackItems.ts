import { Comment, Fragment, Text, TransitionGroup, defineComponent, h } from "vue";
import type { VNode } from "vue";

import { useStackRootContext } from "./context";
import StackItemWrapper from "./StackItemWrapper.vue";

// A `v-for` or a `<template>` in the slot gives a fragment. Open it, so each element is one item.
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

// An added item drops onto the pile from the side away from the hidden items.
// A removed item goes back the same way. Reduced motion keeps only the fade.
const AWAY = {
  bottom:
    "opacity-0! motion-safe:scale-[calc(var(--stack-scale)*0.95)]! motion-safe:[--stack-shift:-24px]",
  top: "opacity-0! motion-safe:scale-[calc(var(--stack-scale)*0.95)]! motion-safe:[--stack-shift:24px]",
};

// Gives each child of the stack its index. Needs a render function: a template cannot loop
// over slot content. It also runs on the server, so the first paint is already stacked.
export default defineComponent({
  name: "StackItems",
  setup(_, { slots }) {
    const root = useStackRootContext();

    return () => {
      const items = flatten(slots.default?.()).map(({ node, path }, index) =>
        h(StackItemWrapper, { key: path + String(node.key ?? `@${index}`), index }, () => node),
      );
      // A removed item leaves the layout, so the next one can take its place at once.
      // The last one stays in it, or the stack would lose its height under the fade.
      const leave = "pointer-events-none z-[calc(var(--stack-z)+1)]! duration-150!";

      return h(
        TransitionGroup,
        {
          name: "stack",
          css: root.animated,
          enterFromClass: AWAY[root.side],
          leaveActiveClass: items.length > 0 ? `${leave} absolute!` : leave,
          leaveToClass: AWAY[root.side],
          onBeforeLeave: (el: Element) => {
            (el as HTMLElement).inert = true;
          },
        },
        { default: () => items },
      );
    };
  },
});

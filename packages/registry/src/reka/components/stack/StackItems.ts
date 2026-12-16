import { Comment, Fragment, Text, defineComponent, h } from "vue";
import type { VNode } from "vue";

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

// Gives each child of the stack its index. Needs a render function: a template cannot loop
// over slot content. It also runs on the server, so the first paint is already stacked.
export default defineComponent({
  name: "StackItems",
  setup(_, { slots }) {
    return () =>
      flatten(slots.default?.()).map(({ node, path }, index) =>
        h(StackItemWrapper, { key: path + String(node.key ?? `@${index}`), index }, () => node),
      );
  },
});

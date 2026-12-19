import { Comment, Fragment, Text, defineComponent, h } from "vue";
import type { VNode } from "vue";

import CardGroupLayer from "./CardGroupLayer.vue";
import CardGroupPocket from "./CardGroupPocket.vue";
import { useCardGroupContext } from "./context";

// A `v-for` or a `<template>` in the slot gives a fragment. Open it, so each element is one card.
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

// Puts each child of the group on its own layer. Needs a render function: a template cannot
// loop over slot content.
export default defineComponent({
  name: "CardGroupItems",
  setup(_, { slots }) {
    const group = useCardGroupContext();

    return () => {
      const cards = flatten(slots.default?.());
      const layers = cards.map(({ node, path }, index) =>
        h(
          CardGroupLayer,
          { key: path + String(node.key ?? `@${index}`), index, count: cards.length },
          () => node,
        ),
      );
      if (group.variant !== "wallet") return layers;
      return [...layers, h(CardGroupPocket, { key: "pocket", count: cards.length })];
    };
  },
});

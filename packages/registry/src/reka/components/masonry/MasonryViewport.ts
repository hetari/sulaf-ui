import { useMounted } from "@vueuse/core";
import { Fragment, defineComponent, h } from "vue";
import type { VNode } from "vue";

import { injectMasonryContext } from "./context";
import MasonryItem from "./MasonryItem.vue";
import MasonryPositioned from "./MasonryPositioned.vue";

function flatten(nodes: VNode[] = []): VNode[] {
  return nodes.flatMap((node) =>
    node.type === Fragment && Array.isArray(node.children)
      ? flatten(node.children as VNode[])
      : node,
  );
}

/**
 * Renders only the items near the window, in the places the positioner gives them. Items that are
 * not measured yet render hidden, in batches, until the window is full. It is a render function
 * because it must pick the `MasonryItem` children and decide which of them to render.
 */
export default defineComponent({
  name: "MasonryViewport",
  setup(_, { slots }) {
    const context = injectMasonryContext();
    const mounted = useMounted();
    // The window was full once, so the first items are in place.
    let filled = false;

    return () => {
      // Read here so a change of the positioner renders this again.
      void context.layoutVersion.value;

      if (!mounted.value && slots.fallback) return slots.fallback();

      const children = flatten(slots.default?.()).filter((node) => node.type === MasonryItem);
      const itemCount = children.length;
      const added = context.reconcile(children.map((child, index) => child.key ?? index));
      const positioner = context.positioner.value;

      // The window, and the overscan screens split above and below it.
      const windowHeight = context.windowHeight.value;
      const extra = (windowHeight * context.overscan.value) / 2;
      const rangeStart = Math.max(0, context.scrollTop.value - extra);
      const rangeEnd = context.scrollTop.value + windowHeight + extra;
      const shortest = positioner.shortestColumn();
      const measured = positioner.size();
      const outdated = shortest < rangeEnd && measured < itemCount;

      const rendered: { index: number; vnode: VNode }[] = [];
      const place = (index: number, left?: number, top?: number) => {
        const child = children[index];
        if (!child) return;
        const key = child.key ?? index;
        const hidden = left === undefined;
        // Items that replace the fallback show at once, so the content does not blink.
        const isNew = hidden ? filled || !slots.fallback : added.has(key);
        rendered.push({
          index,
          vnode: h(
            MasonryPositioned,
            { key, index, left, top, hidden, isNew },
            { default: () => child },
          ),
        });
      };

      positioner.range(rangeStart, rangeEnd, place);

      if (outdated && mounted.value) {
        const batch = Math.min(
          itemCount - measured,
          Math.ceil(((rangeEnd - shortest) / context.itemHeight.value) * positioner.columnCount),
        );
        for (let index = measured; index < measured + batch; index++) place(index);
      }
      if (mounted.value && !outdated) filled = true;

      const measuredHeight = positioner.estimateHeight(measured, context.itemHeight.value);
      const height = Math.ceil(
        measured === itemCount
          ? measuredHeight
          : measuredHeight +
              ((itemCount - measured) / positioner.columnCount) * context.itemHeight.value,
      );

      return h(
        "div",
        {
          style: {
            position: "relative",
            width: "100%",
            maxWidth: "100%",
            height: `${height}px`,
            maxHeight: `${height}px`,
          },
        },
        // Keep the DOM in the order of the items, for screen readers and for tabbing.
        rendered.sort((a, b) => a.index - b.index).map(({ vnode }) => vnode),
      );
    };
  },
});

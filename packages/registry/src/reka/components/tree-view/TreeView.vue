<script setup lang="ts" generic="T extends Record<string, any>">
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useMounted } from "@vueuse/core";
import { TreeRoot, useForwardPropsEmits } from "reka-ui";
import type { FlattenedItem } from "reka-ui";
import {
  TransitionGroup,
  h,
  shallowReactive,
  toRaw,
  toRef,
  useSlots,
  useTemplateRef,
  watchPostEffect,
} from "vue";
import type { VNode } from "vue";

import { provideTreeViewContext } from "./context";
import TreeViewVirtualizer from "./TreeViewVirtualizer.vue";
import type { TreeViewEmits, TreeViewProps } from "./types";
import { useRowLeave } from "./useRowLeave";

// Attributes such as `aria-label` belong on the tree, not on the scroll area.
defineOptions({ inheritAttrs: false });

const props = defineProps<TreeViewProps<T>>();
const emits = defineEmits<TreeViewEmits>();
defineSlots<{
  /** The visible rows, in order. Render one `TreeViewItem` for each. */
  default?: (props: {
    flattenItems: FlattenedItem<T>[];
    modelValue: any;
    expanded: string[];
  }) => any;
}>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "disableAnimation"), emits);
const { countRows, enterRow, leave } = useRowLeave(() => props.disableAnimation);

provideTreeViewContext({
  disableAnimation: toRef(() => props.disableAnimation),
  mounted: useMounted(),
  selectionBehavior: toRef(() => props.selectionBehavior ?? "toggle"),
  disabledKeys: shallowReactive(new Set<string>()),
  rowSelects: new Map(),
  enterRow,
});

// Not the name: two folders can both have an `index.ts`.
const generatedKeys = new WeakMap<object, string>();
let generatedCount = 0;
function defaultKey(item: T) {
  if (item.id != null) return String(item.id);
  const raw = toRaw(item);
  let key = generatedKeys.get(raw);
  if (!key) generatedKeys.set(raw, (key = `tree-view-${++generatedCount}`));
  return key;
}

// The rows take focus, so the scroll area is a tab stop only when no row can be one. The shadcn
// `ScrollArea` does not pass attributes to its viewport.
const area = useTemplateRef<{ $el: HTMLElement }>("area");
watchPostEffect(() => {
  const viewport = area.value?.$el.querySelector<HTMLElement>("[data-reka-scroll-area-viewport]");
  if (viewport) viewport.tabIndex = props.disabled ? 0 : -1;
});

const slots = useSlots();

/** Keeps closed rows on screen while they leave. Virtual rows are not kept. */
function Rows(scope: Record<string, unknown>) {
  const nodes: VNode[] = slots.default?.(scope) ?? [];
  if (nodes.some((node) => node.type === TreeViewVirtualizer)) return nodes;
  // Before the rows render, as each new row asks how to come in.
  countRows((scope.flattenItems as unknown[]).length);
  return h(TransitionGroup, { css: false, onLeave: leave }, { default: () => nodes });
}
</script>

<template>
  <ScrollArea
    ref="area"
    :dir="props.dir"
    :class="
      cn(
        'bg-muted/40 flex max-h-80 w-full flex-col rounded-xl *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1',
        props.class,
      )
    "
  >
    <TreeRoot
      v-slot="slotProps"
      v-bind="{
        'aria-label': 'Tree',
        ...forwarded,
        ...$attrs,
        getKey: props.getKey ?? defaultKey,
      }"
      data-slot="tree-view"
      class="flex flex-col gap-1 p-2 empty:p-0"
    >
      <Rows v-bind="slotProps" />
    </TreeRoot>
  </ScrollArea>
</template>

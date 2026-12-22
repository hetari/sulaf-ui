<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import type { TreeItemSelectEvent } from "reka-ui";
import { computed } from "vue";

import { TreeView, TreeViewItem } from "../tree-view";
import { branchIds, jsonPreview, toJsonNodes } from "./toJsonNodes";
import type { JsonNode, JsonPreviewPart, JsonTreeViewEmits, JsonTreeViewProps } from "./types";

const props = withDefaults(defineProps<JsonTreeViewProps>(), {
  defaultExpandedDepth: 1,
  collapseStringsAfterLength: 30,
  groupArraysAfterLength: 100,
  maxPreviewItems: 3,
  showNonenumerable: true,
  // Code reads left to right, also on a right-to-left page.
  dir: "ltr",
});
const emits = defineEmits<JsonTreeViewEmits>();
defineSlots<{
  /** Replaces one piece of the text of a value, such as to make a URL a link. */
  value?: (props: { part: JsonPreviewPart; node: JsonNode }) => any;
}>();

const forwarded = useForwardPropsEmits(
  reactiveOmit(
    props,
    "class",
    "data",
    "defaultExpanded",
    "defaultExpandedDepth",
    "collapseStringsAfterLength",
    "groupArraysAfterLength",
    "maxPreviewItems",
    "showNonenumerable",
    "quotesOnKeys",
    "selectable",
  ),
  emits,
);

const root = computed(() => toJsonNodes(props.data, props));
const items = computed(() => [root.value]);
const opened = computed(
  () => props.defaultExpanded ?? branchIds(root.value, props.defaultExpandedDepth),
);

function onSelect(event: TreeItemSelectEvent<unknown>) {
  if (props.selectable) return;
  event.preventDefault();
  // A tree that does not select opens and closes with `Enter` and `Space`, as with a click.
  const { originalEvent } = event.detail;
  if (originalEvent instanceof KeyboardEvent) (originalEvent.target as HTMLElement).click();
}
</script>

<template>
  <TreeView
    v-slot="{ flattenItems }"
    aria-label="JSON"
    v-bind="forwarded"
    :items="items"
    :default-expanded="opened"
    :multiple="props.selectable && props.multiple"
    :class="cn('font-mono text-xs', props.class)"
  >
    <TreeViewItem
      v-for="item in flattenItems"
      :key="item._id"
      v-bind="item.bind"
      :class="
        cn(
          'text-muted-foreground min-h-7 gap-1.5 rounded-md py-1 text-xs select-text [--tree-view-indent:1rem]',
          // A focused row shows its whole text: `title` does not reach keyboard or touch.
          'focus-within:[&_.truncate]:wrap-anywhere focus-within:[&_.truncate]:whitespace-normal',
          // `rtl:` also matches a left-to-right tree on a right-to-left page.
          props.dir === 'ltr' &&
            '[&[aria-expanded=false]>[data-slot=tree-view-item-chevron]]:rotate-0',
        )
      "
      @select="onSelect"
    >
      <span class="flex min-w-0 flex-1 items-baseline" data-slot="json-tree-view-text">
        <template v-if="item.level > 1">
          <span
            data-slot="json-tree-view-key"
            :title="item.value.key"
            :class="
              cn(
                'text-foreground max-w-2/5 truncate font-medium',
                item.value.hidden && 'opacity-70',
              )
            "
          >
            {{ props.quotesOnKeys ? `"${item.value.key}"` : item.value.key }}
          </span>
          <span class="me-1.5 shrink-0">:</span>
        </template>
        <span class="min-w-0 flex-1 truncate">
          <span
            v-for="(part, index) in jsonPreview(item.value as JsonNode, props)"
            :key="index"
            :data-type="part.type"
            :title="part.text"
            class="data-[type=bigint]:text-info-foreground data-[type=boolean]:text-warning-foreground data-[type=error]:text-destructive data-[type=number]:text-info-foreground data-[type=string]:text-success-foreground data-[type=boolean]:font-semibold data-[type=circular]:italic data-[type=null]:font-semibold data-[type=null]:italic data-[type=undefined]:italic"
          >
            <slot name="value" :part="part" :node="item.value as JsonNode">{{ part.text }}</slot>
          </span>
        </span>
      </span>
    </TreeViewItem>
  </TreeView>
</template>

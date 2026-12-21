<script setup lang="ts" generic="T extends Record<string, any>">
import { CheckIcon, ChevronRightIcon, MinusIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { TreeItem, useForwardPropsEmits } from "reka-ui";
import { useTemplateRef } from "vue";

import { useTreeViewContext } from "./context";
import type { TreeViewItemEmits, TreeViewItemProps } from "./types";
import { useTreeViewRow } from "./useTreeViewRow";

const props = defineProps<TreeViewItemProps<T>>();
const emits = defineEmits<TreeViewItemEmits<T>>();
defineSlots<{
  /** The content of the row, such as an icon and a name. */
  default?: (props: {
    isExpanded: boolean;
    isSelected: boolean;
    isIndeterminate: boolean | undefined;
    isDisabled: boolean;
    handleToggle: () => void;
    handleSelect: () => void;
  }) => any;
}>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
// `isSelected` also sets `data-active`: Reka gives focus to that row when focus enters the tree.
const { tree, hasChildren, isSelected, onKeydown } = useTreeViewRow(
  () => props.value,
  () => props.disabled,
);

const { disableAnimation, mounted } = useTreeViewContext();
// `aria-checked` sits on the Reka row itself, so it is read from the row, not from its slot.
const row = useTemplateRef<{ isIndeterminate: boolean | undefined }>("row");
// Read once: the rows of the first render, also on the server, do not animate in.
// Virtual rows are also created by scrolling.
const enters = mounted.value && !tree.isVirtual.value;
</script>

<template>
  <TreeItem
    ref="row"
    v-slot="slotProps"
    v-bind="forwarded"
    :value="props.value"
    :level="props.level"
    data-slot="tree-view-item"
    :data-active="isSelected ? '' : undefined"
    :aria-checked="row?.isIndeterminate ? 'mixed' : undefined"
    :style="{ '--tree-view-level': props.level }"
    :class="
      cn(
        'hover:bg-muted focus-visible:ring-ring/50 w-full data-selected:bg-accent data-selected:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xl py-2 ps-[calc((var(--tree-view-level)-1)*var(--tree-view-indent,1.25rem)+0.5rem)] pe-2 text-sm outline-none select-none focus-visible:ring-3 data-disabled:pointer-events-none data-disabled:opacity-50 data-selected:font-medium motion-safe:transition-[background-color,box-shadow] pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg:not([class*=text-])]:text-muted-foreground',
        !disableAnimation &&
          enters &&
          'duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] starting:opacity-0 motion-safe:transition-[opacity,translate,filter,background-color,box-shadow] motion-safe:starting:translate-y-2 motion-safe:starting:blur-[2px] motion-reduce:transition-opacity',
        props.class,
      )
    "
    @keydown="onKeydown"
  >
    <!-- With `asChild` the row is your own element, so nothing is added around your content. -->
    <template v-if="!props.asChild">
      <ChevronRightIcon
        v-if="hasChildren"
        aria-hidden="true"
        data-slot="tree-view-item-chevron"
        :class="
          cn(
            slotProps.isExpanded ? 'rotate-90' : 'rtl:rotate-180',
            !disableAnimation &&
              'motion-safe:transition-[rotate] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.77,0,0.175,1)]',
          )
        "
      />
      <!-- Keeps the content of a row with no children in line with its siblings. -->
      <span v-else aria-hidden="true" class="size-4 shrink-0" />
    </template>

    <slot v-bind="slotProps" />

    <span
      v-if="!props.asChild && tree.multiple.value"
      aria-hidden="true"
      data-slot="tree-view-item-indicator"
      class="ms-auto size-4 shrink-0"
    >
      <MinusIcon v-if="slotProps.isIndeterminate" />
      <CheckIcon v-else-if="slotProps.isSelected" />
    </span>
  </TreeItem>
</template>

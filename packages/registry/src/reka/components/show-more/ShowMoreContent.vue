<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useElementSize, usePreferredReducedMotion } from "@vueuse/core";
import { motion } from "motion-v";
import {
  AccordionContent,
  type CollapsibleContentEmits,
  injectAccordionItemContext,
  injectAccordionRootContext,
  useForwardPropsEmits,
} from "reka-ui";
import { computed, useTemplateRef, watchEffect } from "vue";

import { useShowMoreItemContext, useShowMoreRootContext } from "./context";
import type { ShowMoreContentProps } from "./types";

const props = defineProps<ShowMoreContentProps>();
const emits = defineEmits<CollapsibleContentEmits>();
const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

const root = useShowMoreRootContext();
const item = useShowMoreItemContext();
const accordion = injectAccordionRootContext();
const accordionItem = injectAccordionItemContext();

const content = useTemplateRef<HTMLElement>("content");
const { height: contentHeight } = useElementSize(content);
const { height: measuredLine } = useElementSize(useTemplateRef<HTMLElement>("line"));
const reducedMotion = usePreferredReducedMotion();

const collapsedHeight = computed(() => measuredLine.value * root.threshold);

watchEffect(() => {
  // The line, not the collapsed height, so that `threshold` 0 still gets a button.
  // Empty content counts too, so that its button goes away.
  if (measuredLine.value > 0) {
    // Whole pixels, so that sub-pixel rounding does not count as overflow.
    item.isTruncated = Math.trunc(contentHeight.value) > Math.trunc(collapsedHeight.value);
  }
});

// `max-height`, not `height`: short content keeps its own height, also on the server.
const maxHeight = computed(() => {
  if (accordionItem.open.value) return contentHeight.value ? `${contentHeight.value}px` : "none";
  return measuredLine.value ? `${collapsedHeight.value}px` : `calc(${root.threshold} * 1lh)`;
});

const transition = computed(() => ({
  duration: reducedMotion.value === "reduce" ? 0 : (root.animation?.duration ?? 0.35),
  ease: root.animation?.ease ?? "easeInOut",
}));

// Opens the item when focus moves to a link or a control in the hidden part.
function onFocusin(event: FocusEvent) {
  if (accordionItem.open.value || accordionItem.disabled.value || !item.isTruncated) return;
  const { bottom } = (event.target as HTMLElement).getBoundingClientRect();
  if (bottom - content.value!.getBoundingClientRect().top > collapsedHeight.value) {
    accordion.changeModelValue(item.value);
  }
}
</script>

<template>
  <AccordionContent
    v-bind="forwarded"
    force-mount
    data-slot="show-more-content"
    :class="cn(props.class)"
  >
    <motion.div
      data-slot="show-more-viewport"
      :class="
        cn(
          // `clip`, not `hidden`: focus cannot scroll the hidden part into view.
          'relative overflow-clip',
          root.fade &&
            item.isTruncated &&
            !accordionItem.open.value &&
            '[mask-image:linear-gradient(to_bottom,black_calc(100%-3.5rem),transparent)]',
        )
      "
      :initial="false"
      :animate="{ maxHeight }"
      :transition="transition"
    >
      <!-- One line of text, to measure the line height. -->
      <div ref="line" aria-hidden="true" class="pointer-events-none invisible absolute select-none">
        M
      </div>

      <div ref="content" class="flow-root" @focusin="onFocusin">
        <slot />
      </div>
    </motion.div>
  </AccordionContent>
</template>

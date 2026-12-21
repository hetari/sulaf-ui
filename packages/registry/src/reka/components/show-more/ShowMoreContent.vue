<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, refAutoReset, useElementSize } from "@vueuse/core";
import {
  AccordionContent,
  type CollapsibleContentEmits,
  injectAccordionItemContext,
  injectAccordionRootContext,
  useForwardPropsEmits,
} from "reka-ui";
import { computed, useTemplateRef, watch, watchEffect } from "vue";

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

// Animates only the toggle. When the content or the box changes size, the height follows at once.
// Longer than the transition below, so that it does not cut the end.
const toggling = refAutoReset(false, 300);
watch(accordionItem.open, () => (toggling.value = true));

// Opens the item when focus moves to a link or a control in the hidden part.
function onFocusin(event: FocusEvent) {
  if (accordionItem.open.value || accordionItem.disabled.value || !item.isTruncated) return;
  const { bottom } = (event.target as HTMLElement).getBoundingClientRect();
  if (bottom - content.value!.getBoundingClientRect().top > collapsedHeight.value) {
    accordion.changeModelValue(accordionItem.value.value);
  }
}
</script>

<template>
  <!--
    Reka makes this a region landmark named by the button. Several items then have landmarks with
    the same name, and without a button the name points to nothing. So it is a plain element.
  -->
  <AccordionContent
    v-bind="forwarded"
    force-mount
    :role="undefined"
    :aria-labelledby="undefined"
    data-slot="show-more-content"
    :class="cn(props.class)"
  >
    <div
      data-slot="show-more-viewport"
      :class="
        cn(
          // `clip`, not `hidden`: focus cannot scroll the hidden part into view.
          'relative overflow-clip',
          toggling &&
            !root.disableAnimation && [
              'motion-safe:transition-[max-height,mask-size] motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
              accordionItem.open.value ? 'motion-safe:duration-240' : 'motion-safe:duration-160',
            ],
          // The fade stays while open, moved below the edge, so that it slides out and back in.
          root.fade &&
            item.isTruncated && [
              '[mask-image:linear-gradient(to_bottom,black_calc(100%-3.5rem),transparent)]',
              accordionItem.open.value
                ? '[mask-size:100%_calc(100%+3.5rem)]'
                : '[mask-size:100%_100%]',
            ],
        )
      "
      :style="{ maxHeight }"
    >
      <!-- One line of text, to measure the line height. -->
      <div ref="line" aria-hidden="true" class="pointer-events-none invisible absolute select-none">
        M
      </div>

      <div ref="content" class="flow-root" @focusin="onFocusin">
        <slot />
      </div>
    </div>
  </AccordionContent>
</template>

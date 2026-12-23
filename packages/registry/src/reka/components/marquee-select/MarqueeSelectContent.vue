<script setup lang="ts">
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnMounted } from "@vueuse/core";
import { ListboxContent, useForwardProps } from "reka-ui";
import { shallowRef, useTemplateRef } from "vue";

import { useMarqueeSelectContext } from "./context";
import type { MarqueeSelectContentProps } from "./types";
import { useMarqueeSelect } from "./useMarqueeSelect";

// Attributes such as `aria-label` belong on the listbox, not on the scroll area.
defineOptions({ inheritAttrs: false });

const props = defineProps<MarqueeSelectContentProps>();
defineSlots<{
  /** The items. */
  default?: () => unknown;
}>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "scrollClass"));

const context = useMarqueeSelectContext();
const scrollArea = useTemplateRef<InstanceType<typeof ScrollArea>>("scrollArea");
const viewport = shallowRef<HTMLElement | null>(null);

tryOnMounted(() => {
  const element = scrollArea.value?.$el as HTMLElement | undefined;
  viewport.value = element?.querySelector("[data-slot=scroll-area-viewport]") ?? null;
});

useMarqueeSelect(viewport, context, {
  // A see-through fill with a see-through edge outside it, so both take the color behind them.
  box: () =>
    cn(
      "bg-primary/10 ring-primary/50 forced-colors:outline-1 forced-colors:outline-[Highlight] rounded-sm ring-1",
      // A fade in only: it goes at once on release, as a desktop's box does. No `duration-*`, which
      // would also ease the box's size and make it trail the pointer.
      !context.disableAnimation.value &&
        "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]",
    ),
  // Above dialogs, where Viselect puts it on the body.
  layer: "z-50!",
});
</script>

<template>
  <ScrollArea
    ref="scrollArea"
    :class="
      cn(
        'flex max-h-72 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1',
        props.scrollClass,
      )
    "
  >
    <!-- Before `v-bind`, so that your `aria-label` or `aria-labelledby` names the list instead. -->
    <ListboxContent
      aria-label="Items"
      v-bind="{ ...forwarded, ...$attrs }"
      data-slot="marquee-select-content"
      :class="cn('relative flex flex-col gap-2 p-3 outline-none select-none', props.class)"
    >
      <slot />
    </ListboxContent>
  </ScrollArea>
</template>

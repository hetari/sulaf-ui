<script setup lang="ts">
import { CommandList } from "@sulaf/ui/components/ui/command";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { ListboxContentProps } from "reka-ui";
import { useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";
import { useTemplateRef, watch } from "vue";

import { injectCommandStackContext } from "./context";

const props = defineProps<ListboxContentProps & { class?: HTMLAttributes["class"] }>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { activePage } = injectCommandStackContext();
const scrollArea = useTemplateRef<{ $el: HTMLElement }>("scrollArea");

// Each page starts at the top.
watch(
  activePage,
  () => {
    scrollArea.value?.$el
      .querySelector<HTMLElement>("[data-slot=scroll-area-viewport]")
      ?.scrollTo({ top: 0 });
  },
  { flush: "post" },
);
</script>

<template>
  <ScrollArea
    ref="scrollArea"
    :class="
      cn(
        'flex max-h-[300px] flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1 *:data-[slot=scroll-area-viewport]:scroll-py-1',
        props.class,
      )
    "
  >
    <CommandList v-bind="forwarded" data-slot="command-stack-list" class="max-h-none p-1">
      <slot />
    </CommandList>
  </ScrollArea>
</template>

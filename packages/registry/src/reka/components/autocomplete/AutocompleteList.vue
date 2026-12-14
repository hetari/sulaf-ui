<script setup lang="ts">
import { ComboboxViewport } from "@sulaf/ui/components/ui/combobox";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { type ComboboxViewportProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<ComboboxViewportProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ScrollArea
    :class="
      cn(
        'flex max-h-[300px] flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1 *:data-[slot=scroll-area-viewport]:scroll-py-1',
        props.class,
      )
    "
  >
    <ComboboxViewport v-bind="forwarded" data-slot="autocomplete-list" class="max-h-none">
      <slot />
    </ComboboxViewport>
  </ScrollArea>
</template>

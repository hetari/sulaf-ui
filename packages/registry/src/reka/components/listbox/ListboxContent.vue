<script setup lang="ts">
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxContent, useForwardProps } from "reka-ui";

import ListboxRows from "./ListboxRows";
import type { ListboxContentProps } from "./types";

// Attributes such as `aria-label` belong on the listbox, not on the scroll area.
defineOptions({ inheritAttrs: false });

const props = defineProps<ListboxContentProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ScrollArea
    class="flex max-h-72 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
  >
    <!-- Before `v-bind`, so that your `aria-label` or `aria-labelledby` names the list instead. -->
    <ListboxContent
      aria-label="Options"
      v-bind="{ ...forwarded, ...$attrs }"
      data-slot="listbox-content"
      :class="cn('relative flex flex-col gap-1 p-2', props.class)"
    >
      <ListboxRows resize><slot /></ListboxRows>
    </ListboxContent>
  </ScrollArea>
</template>

<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxItem, ListboxItemIndicator, useForwardPropsEmits } from "reka-ui";

import type { ListboxItemEmits, ListboxItemProps } from "./types";

const props = defineProps<ListboxItemProps>();
const emits = defineEmits<ListboxItemEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
</script>

<template>
  <ListboxItem
    v-bind="forwarded"
    data-slot="listbox-item"
    :class="
      cn(
        'data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*=text-])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
        props.class,
      )
    "
  >
    <slot />
    <ListboxItemIndicator data-slot="listbox-item-indicator" class="ms-auto">
      <CheckIcon aria-hidden="true" />
    </ListboxItemIndicator>
  </ListboxItem>
</template>

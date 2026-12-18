<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxRoot, useForwardPropsEmits } from "reka-ui";
import { toRef } from "vue";

import { provideListboxContext } from "./context";
import type { ListboxEmits, ListboxProps } from "./types";

const props = defineProps<ListboxProps>();
const emits = defineEmits<ListboxEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "disableAnimation"), emits);

provideListboxContext({ disableAnimation: toRef(() => props.disableAnimation) });
</script>

<template>
  <ListboxRoot
    v-slot="slotProps"
    v-bind="forwarded"
    data-slot="listbox"
    :class="
      cn(
        'bg-popover text-popover-foreground flex w-full flex-col overflow-hidden rounded-md border',
        props.class,
      )
    "
  >
    <slot v-bind="slotProps" />
  </ListboxRoot>
</template>

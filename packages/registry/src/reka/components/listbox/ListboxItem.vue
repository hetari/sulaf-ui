<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxItem, ListboxItemIndicator, useForwardPropsEmits } from "reka-ui";

import { useListboxContext } from "./context";
import type { ListboxItemEmits, ListboxItemProps } from "./types";

const props = defineProps<ListboxItemProps>();
const emits = defineEmits<ListboxItemEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
const { disableAnimation } = useListboxContext();
</script>

<template>
  <ListboxItem
    v-bind="forwarded"
    data-slot="listbox-item"
    :class="
      cn(
        'data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*=text-])]:text-muted-foreground relative flex cursor-default items-center gap-3 rounded-xl p-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
        props.class,
      )
    "
  >
    <slot />
    <!-- Always mounted, so the mark can leave, and a row that a filter brings back does not replay it.
         The tick is revealed left to right, as it is written, also in RTL. It leaves faster. -->
    <ListboxItemIndicator
      force-mount
      data-slot="listbox-item-indicator"
      :class="
        cn(
          'ms-auto data-[state=unchecked]:opacity-0',
          !disableAnimation && [
            'transition-opacity duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]',
            'motion-safe:transition-[opacity,scale,clip-path] motion-safe:data-[state=checked]:[transition-duration:100ms,200ms,240ms]',
            'motion-safe:[clip-path:inset(0)] motion-safe:data-[state=unchecked]:scale-90 motion-safe:data-[state=unchecked]:[clip-path:inset(0_100%_0_0)]',
          ],
        )
      "
    >
      <CheckIcon aria-hidden="true" />
    </ListboxItemIndicator>
  </ListboxItem>
</template>

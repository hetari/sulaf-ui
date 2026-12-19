<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
import { ComboboxItem } from "@sulaf/ui/components/ui/combobox";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import {
  type ComboboxItemEmits,
  ComboboxItemIndicator,
  type ComboboxItemProps,
  useForwardPropsEmits,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

import { useAutocompleteContext } from "./context";

const props = defineProps<ComboboxItemProps & { class?: HTMLAttributes["class"] }>();
const emits = defineEmits<ComboboxItemEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

const { disableAnimation } = useAutocompleteContext();
</script>

<template>
  <ComboboxItem
    ref="item"
    v-bind="forwarded"
    data-slot="autocomplete-item"
    :class="cn(props.class)"
  >
    <slot />

    <!-- Always mounted, so the tick is drawn on a click but not again when the filter adds the item. -->
    <ComboboxItemIndicator
      force-mount
      data-slot="autocomplete-item-indicator"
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
      <CheckIcon class="size-4" />
    </ComboboxItemIndicator>
  </ComboboxItem>
</template>

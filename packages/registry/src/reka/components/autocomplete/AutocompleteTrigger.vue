<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import { ComboboxTrigger } from "@sulaf/ui/components/ui/combobox";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { type ComboboxTriggerProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { useAutocompleteContext } from "./context";

const props = defineProps<ComboboxTriggerProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { disableAnimation } = useAutocompleteContext();
</script>

<template>
  <ComboboxTrigger
    v-bind="forwarded"
    aria-label="Toggle autocomplete options"
    data-slot="autocomplete-trigger"
    :class="
      cn(
        'group/autocomplete-trigger relative cursor-pointer rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        // A 24px target around the 16px icon.
        'after:absolute after:-inset-1 disabled:pointer-events-none disabled:opacity-50',
        props.class,
      )
    "
  >
    <slot>
      <ChevronDownIcon
        :class="
          cn(
            'size-4 text-muted-foreground group-data-[state=open]/autocomplete-trigger:rotate-180',
            !disableAnimation &&
              'motion-safe:transition-transform motion-safe:duration-130 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-data-[state=open]/autocomplete-trigger:duration-180',
          )
        "
      />
    </slot>
  </ComboboxTrigger>
</template>

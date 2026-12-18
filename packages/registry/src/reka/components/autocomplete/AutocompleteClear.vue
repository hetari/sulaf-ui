<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ComboboxCancel, type ComboboxCancelProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { useAutocompleteContext } from "./context";

const props = defineProps<ComboboxCancelProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { searchTerm } = useAutocompleteContext();
</script>

<template>
  <ComboboxCancel
    v-bind="forwarded"
    aria-label="Clear"
    data-slot="autocomplete-clear"
    :class="
      cn(
        'inline-flex cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none motion-safe:transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
        props.class,
      )
    "
    @click="searchTerm = ''"
  >
    <slot>
      <XIcon class="size-4" />
    </slot>
  </ComboboxCancel>
</template>

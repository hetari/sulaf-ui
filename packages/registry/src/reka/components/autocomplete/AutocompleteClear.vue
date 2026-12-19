<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import {
  ComboboxCancel,
  type ComboboxCancelProps,
  injectComboboxRootContext,
  useForwardProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

import { useAutocompleteContext } from "./context";

const props = defineProps<ComboboxCancelProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { searchTerm } = useAutocompleteContext();
// Reka's cancel button does not follow the root, so a disabled field could still be cleared.
const { disabled } = injectComboboxRootContext();
</script>

<template>
  <ComboboxCancel
    v-bind="forwarded"
    aria-label="Clear"
    :disabled="disabled"
    data-slot="autocomplete-clear"
    :class="
      cn(
        'relative inline-flex cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none motion-safe:transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
        // A 24px target around the 16px icon.
        'after:absolute after:-inset-1 disabled:pointer-events-none disabled:opacity-50',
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

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useMounted } from "@vueuse/core";
import {
  ComboboxInput,
  type ComboboxInputEmits,
  type ComboboxInputProps,
  useForwardPropsEmits,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

import { useAutocompleteContext } from "./context";

const props = defineProps<ComboboxInputProps & { class?: HTMLAttributes["class"] }>();
const emits = defineEmits<ComboboxInputEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "modelValue"), emits);

const { searchTerm } = useAutocompleteContext();
const isMounted = useMounted();

// Reka resets the input text while it sets up. That must not clear a starting search term.
function onSearchTermChange(value: string) {
  if (isMounted.value || !searchTerm.value) searchTerm.value = value;
}
</script>

<template>
  <ComboboxInput
    v-bind="forwarded"
    :model-value="props.modelValue ?? searchTerm"
    data-slot="autocomplete-input"
    :class="
      cn(
        'h-9 w-full min-w-0 flex-1 bg-transparent px-3 py-1 text-sm outline-none',
        'placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
        props.class,
      )
    "
    @update:model-value="onSearchTermChange"
  >
    <slot />
  </ComboboxInput>
</template>

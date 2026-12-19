<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ComboboxRoot, type ComboboxRootEmits, useForwardPropsEmits } from "reka-ui";
import { type HTMLAttributes, toRef } from "vue";

import { provideAutocompleteContext } from "./context";
import type { AutocompleteProps } from "./types";

const props = defineProps<AutocompleteProps & { class?: HTMLAttributes["class"] }>();
const emits = defineEmits<ComboboxRootEmits>();
const searchTerm = defineModel<string>("searchTerm", { default: "" });

provideAutocompleteContext({
  searchTerm,
  disableAnimation: toRef(() => props.disableAnimation),
  ignoreFilter: toRef(() => Boolean(props.ignoreFilter)),
});

const forwarded = useForwardPropsEmits(
  reactiveOmit(props, "class", "searchTerm", "disableAnimation"),
  emits,
);
</script>

<template>
  <ComboboxRoot
    v-slot="slotProps"
    v-bind="forwarded"
    data-slot="autocomplete"
    :class="cn(props.class)"
  >
    <slot v-bind="slotProps" />
  </ComboboxRoot>
</template>

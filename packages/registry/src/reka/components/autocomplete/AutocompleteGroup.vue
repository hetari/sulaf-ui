<script setup lang="ts">
import { ComboboxGroup } from "@sulaf/ui/components/ui/combobox";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { type ComboboxGroupProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<ComboboxGroupProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ComboboxGroup v-bind="forwarded" data-slot="autocomplete-group" :class="cn(props.class)">
    <slot />
  </ComboboxGroup>
</template>

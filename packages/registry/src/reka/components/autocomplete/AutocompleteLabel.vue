<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ComboboxLabel, type ComboboxLabelProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<ComboboxLabelProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ComboboxLabel
    v-bind="forwarded"
    data-slot="autocomplete-label"
    :class="cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', props.class)"
  >
    <slot />
  </ComboboxLabel>
</template>

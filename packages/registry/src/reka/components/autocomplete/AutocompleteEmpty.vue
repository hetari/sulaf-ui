<script setup lang="ts">
import { ComboboxEmpty } from "@sulaf/ui/components/ui/combobox";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { type ComboboxEmptyProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<ComboboxEmptyProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ComboboxEmpty
    v-bind="forwarded"
    data-slot="autocomplete-empty"
    :class="cn('text-muted-foreground text-xs', props.class)"
  >
    <slot />
  </ComboboxEmpty>
</template>

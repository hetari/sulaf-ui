<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import { ComboboxTrigger } from "@sulaf/ui/components/ui/combobox";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { type ComboboxTriggerProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<ComboboxTriggerProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ComboboxTrigger
    v-bind="forwarded"
    aria-label="Toggle autocomplete options"
    data-slot="autocomplete-trigger"
    :class="
      cn(
        'cursor-pointer rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring',
        props.class,
      )
    "
  >
    <slot>
      <ChevronDownIcon class="size-4 text-muted-foreground" />
    </slot>
  </ComboboxTrigger>
</template>

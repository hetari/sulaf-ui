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

const props = defineProps<ComboboxItemProps & { class?: HTMLAttributes["class"] }>();
const emits = defineEmits<ComboboxItemEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
</script>

<template>
  <ComboboxItem v-bind="forwarded" data-slot="autocomplete-item" :class="cn(props.class)">
    <slot />

    <ComboboxItemIndicator data-slot="autocomplete-item-indicator" class="ms-auto">
      <CheckIcon class="size-4" />
    </ComboboxItemIndicator>
  </ComboboxItem>
</template>

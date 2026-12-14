<script setup lang="ts">
import { ComboboxList } from "@sulaf/ui/components/ui/combobox";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import {
  type ComboboxContentEmits,
  type ComboboxContentProps,
  useForwardPropsEmits,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

// `sticky` is left out: with it, `vue-tsc` in a Nuxt app types the component's props as `never`.
const props = withDefaults(
  defineProps<Omit<ComboboxContentProps, "sticky"> & { class?: HTMLAttributes["class"] }>(),
  {
    position: "popper",
    align: "start",
    sideOffset: 8,
  },
);
const emits = defineEmits<ComboboxContentEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
</script>

<template>
  <ComboboxList
    v-bind="forwarded"
    data-slot="autocomplete-content"
    :class="cn('w-(--reka-combobox-trigger-width)', props.class)"
  >
    <slot />
  </ComboboxList>
</template>

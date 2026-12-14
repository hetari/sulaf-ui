<script setup lang="ts">
import { InputGroup } from "@sulaf/ui/components/ui/input-group";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ComboboxAnchor, type ComboboxAnchorProps, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<ComboboxAnchorProps & { class?: HTMLAttributes["class"] }>();

const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ComboboxAnchor v-bind="forwarded" data-slot="autocomplete-control">
    <InputGroup
      :class="
        cn(
          'has-[[data-slot=autocomplete-input]:focus-visible]:border-ring has-[[data-slot=autocomplete-input]:focus-visible]:ring-3 has-[[data-slot=autocomplete-input]:focus-visible]:ring-ring/50',
          props.class,
        )
      "
    >
      <slot />
    </InputGroup>
  </ComboboxAnchor>
</template>

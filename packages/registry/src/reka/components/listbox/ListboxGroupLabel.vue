<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxGroupLabel, useForwardProps } from "reka-ui";

import type { ListboxGroupLabelProps } from "./types";

const props = defineProps<ListboxGroupLabelProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ListboxGroupLabel
    v-bind="forwarded"
    data-slot="listbox-group-label"
    :class="cn('text-muted-foreground px-2 py-1.5 text-xs font-medium', props.class)"
  >
    <slot />
  </ListboxGroupLabel>
</template>

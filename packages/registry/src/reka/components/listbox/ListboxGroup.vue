<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxGroup, useForwardProps } from "reka-ui";

import ListboxRows from "./ListboxRows";
import type { ListboxGroupProps } from "./types";

const props = defineProps<ListboxGroupProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ListboxGroup
    v-bind="forwarded"
    data-slot="listbox-group"
    :class="cn('relative flex flex-col gap-1', props.class)"
  >
    <slot />
  </ListboxGroup>
</template>

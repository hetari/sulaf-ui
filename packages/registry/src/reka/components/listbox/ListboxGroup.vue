<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core";
import { ListboxGroup, useForwardProps } from "reka-ui";

import type { ListboxGroupProps } from "./types";

const props = defineProps<ListboxGroupProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ListboxGroup v-bind="forwarded" data-slot="listbox-group" :class="props.class">
    <slot />
  </ListboxGroup>
</template>

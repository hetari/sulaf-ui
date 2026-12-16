<script setup lang="ts">
import { CommandEmpty } from "@sulaf/ui/components/ui/command";
import { reactiveOmit } from "@vueuse/core";
import type { PrimitiveProps } from "reka-ui";
import { useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { injectCommandStackContext } from "./context";

const props = defineProps<PrimitiveProps & { class?: HTMLAttributes["class"] }>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { isLoading } = injectCommandStackContext();
</script>

<template>
  <CommandEmpty
    v-if="!isLoading"
    v-bind="forwarded"
    data-slot="command-stack-empty"
    :class="props.class"
  >
    <slot>No results found.</slot>
  </CommandEmpty>
</template>

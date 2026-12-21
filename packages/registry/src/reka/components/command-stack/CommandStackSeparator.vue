<script setup lang="ts">
import { CommandSeparator } from "@sulaf/ui/components/ui/command";
import { reactiveOmit } from "@vueuse/core";
import type { SeparatorProps } from "reka-ui";
import { useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<SeparatorProps & { class?: HTMLAttributes["class"] }>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <CommandSeparator v-bind="forwarded" data-slot="command-stack-separator" :class="props.class">
    <slot />
  </CommandSeparator>
</template>

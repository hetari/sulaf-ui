<script setup lang="ts">
import { CommandGroup } from "@sulaf/ui/components/ui/command";
import { reactiveOmit } from "@vueuse/core";
import type { ListboxGroupProps } from "reka-ui";
import { useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<
  ListboxGroupProps & { class?: HTMLAttributes["class"]; heading?: string }
>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <CommandGroup v-bind="forwarded" data-slot="command-stack-group" :class="props.class">
    <slot />
  </CommandGroup>
</template>

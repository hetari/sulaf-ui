<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useStackRootContext } from "./context";
import type { StackItemProps } from "./types";

const props = withDefaults(defineProps<StackItemProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useStackRootContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="stack-item"
    :data-state="root.expanded ? 'expanded' : 'collapsed'"
    :class="cn('rounded-lg border bg-card p-4 text-card-foreground shadow-sm', props.class)"
  >
    <slot />
  </Primitive>
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useSwapContext } from "./context";
import type { SwapOffProps } from "./types";

const props = withDefaults(defineProps<SwapOffProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useSwapContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="swap-off"
    :data-state="context.swapped ? 'on' : 'off'"
    :aria-hidden="context.swapped || undefined"
    :inert="context.swapped"
    :class="
      cn(
        'transition-all duration-300 motion-reduce:transition-none',
        'data-[state=on]:pointer-events-none data-[state=on]:absolute data-[state=on]:opacity-0',
        'motion-safe:group-data-[animation=rotate]/swap:data-[state=on]:rotate-180',
        'motion-safe:group-data-[animation=flip]/swap:data-[state=on]:[transform:rotateY(180deg)]',
        'motion-safe:group-data-[animation=scale]/swap:data-[state=on]:scale-0',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

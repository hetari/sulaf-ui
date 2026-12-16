<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useSwapContext } from "./context";
import type { SwapOnProps } from "./types";

const props = withDefaults(defineProps<SwapOnProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useSwapContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="swap-on"
    :data-state="context.swapped ? 'on' : 'off'"
    :aria-hidden="!context.swapped || undefined"
    :inert="!context.swapped"
    :class="
      cn(
        'transition-all duration-300 motion-reduce:transition-none',
        'data-[state=off]:pointer-events-none data-[state=off]:absolute data-[state=off]:opacity-0',
        'motion-safe:group-data-[animation=rotate]/swap:data-[state=off]:rotate-180',
        'motion-safe:group-data-[animation=flip]/swap:data-[state=off]:[transform:rotateY(180deg)]',
        'motion-safe:group-data-[animation=scale]/swap:data-[state=off]:scale-0',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

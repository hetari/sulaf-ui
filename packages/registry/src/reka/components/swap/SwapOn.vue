<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useSwapContext } from "./context";
import { swapTransition } from "./motion";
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
        !context.disableAnimation && swapTransition(context.animation, context.swapped),
        'data-[state=off]:pointer-events-none data-[state=off]:absolute data-[state=off]:opacity-0',
        context.animation !== 'flip' && 'motion-safe:data-[state=off]:blur-xs',
        'motion-safe:group-data-[animation=rotate]/swap:data-[state=off]:-rotate-90',
        'motion-safe:group-data-[animation=scale]/swap:data-[state=off]:scale-50',
        'group-data-[animation=flip]/swap:backface-hidden',
        'motion-safe:group-data-[animation=flip]/swap:data-[state=off]:opacity-100',
        'motion-safe:group-data-[animation=flip]/swap:data-[state=off]:[transform:rotateY(-180deg)]',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

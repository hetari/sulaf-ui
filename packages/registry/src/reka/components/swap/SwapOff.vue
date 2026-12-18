<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useSwapContext } from "./context";
import { swapTransition } from "./motion";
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
        !context.disableAnimation && swapTransition(context.animation, !context.swapped),
        'data-[state=on]:pointer-events-none data-[state=on]:absolute data-[state=on]:opacity-0',
        context.animation !== 'flip' && 'motion-safe:data-[state=on]:blur-xs',
        'motion-safe:group-data-[animation=rotate]/swap:data-[state=on]:rotate-90',
        'motion-safe:group-data-[animation=scale]/swap:data-[state=on]:scale-50',
        'group-data-[animation=flip]/swap:backface-hidden',
        'motion-safe:group-data-[animation=flip]/swap:data-[state=on]:opacity-100',
        'motion-safe:group-data-[animation=flip]/swap:data-[state=on]:[transform:rotateY(180deg)]',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

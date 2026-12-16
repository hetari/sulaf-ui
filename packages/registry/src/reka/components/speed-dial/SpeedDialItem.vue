<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps, useId } from "reka-ui";
import { reactive } from "vue";

import { provideSpeedDialItemContext, useSpeedDialRootContext } from "./context";
import type { SpeedDialItemProps } from "./types";

const props = withDefaults(defineProps<SpeedDialItemProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useSpeedDialRootContext();
provideSpeedDialItemContext(
  reactive({ labelId: useId(undefined, "speed-dial-label"), hasLabel: false }),
);
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="speed-dial-item"
    :data-state="root.open ? 'open' : 'closed'"
    :data-side="root.side"
    :class="
      cn(
        'flex items-center gap-1.5 transition-[opacity,translate,visibility] duration-200 ease-out motion-reduce:transition-none',
        // Open: the closest action first. Closed: the farthest action first.
        '[transition-delay:calc(var(--speed-dial-index,0)*var(--speed-dial-stagger,0ms))]',
        'data-[state=closed]:invisible data-[state=closed]:opacity-0',
        'data-[state=closed]:[transition-delay:calc((var(--speed-dial-count,1)-1-var(--speed-dial-index,0))*var(--speed-dial-stagger,0ms))]',
        'data-[state=closed]:data-[side=top]:translate-y-2 data-[state=closed]:data-[side=bottom]:-translate-y-2',
        'data-[state=closed]:data-[side=left]:translate-x-2 data-[state=closed]:data-[side=right]:-translate-x-2',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

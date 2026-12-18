<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps, useId } from "reka-ui";
import { reactive } from "vue";

import { provideSpeedDialItemContext, useSpeedDialRootContext } from "./context";
import type { SpeedDialItemProps, SpeedDialSide } from "./types";

const props = withDefaults(defineProps<SpeedDialItemProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useSpeedDialRootContext();
provideSpeedDialItemContext(
  reactive({ labelId: useId(undefined, "speed-dial-label"), hasLabel: false }),
);

// A closed item sits a little closer to the trigger, and grows out of it. `start` and `end`
// placement flips in RTL, so the sideways motion flips with it.
const motionFrom: Record<SpeedDialSide, string> = {
  top: "origin-bottom-right rtl:origin-bottom-left data-[state=closed]:translate-y-2",
  bottom: "origin-top-right rtl:origin-top-left data-[state=closed]:-translate-y-2",
  left: "origin-right rtl:origin-left data-[state=closed]:translate-x-2 rtl:data-[state=closed]:-translate-x-2",
  right:
    "origin-left rtl:origin-right data-[state=closed]:-translate-x-2 rtl:data-[state=closed]:translate-x-2",
};
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="speed-dial-item"
    :data-state="root.open ? 'open' : 'closed'"
    :data-side="root.side"
    :class="
      cn(
        'flex items-center gap-1.5 data-[state=closed]:invisible data-[state=closed]:scale-90 data-[state=closed]:opacity-0',
        motionFrom[root.side],
        // Open: the closest action first. Closed: the farthest action first, with half the stagger.
        !root.disableAnimation && [
          'motion-safe:transition-[opacity,translate,scale,visibility] motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
          'motion-safe:duration-[160ms,240ms,240ms,240ms] motion-safe:data-[state=closed]:duration-[140ms]',
          'motion-safe:[transition-delay:calc(var(--speed-dial-index,0)*var(--speed-dial-stagger,0ms))]',
          'motion-safe:data-[state=closed]:[transition-delay:calc((var(--speed-dial-count,1)-1-var(--speed-dial-index,0))*var(--speed-dial-stagger,0ms)/2)]',
        ],
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

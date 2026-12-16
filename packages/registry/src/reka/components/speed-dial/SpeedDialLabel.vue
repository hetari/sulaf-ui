<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnScopeDispose } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useSpeedDialItemContext } from "./context";
import type { SpeedDialLabelProps } from "./types";

const props = withDefaults(defineProps<SpeedDialLabelProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

// The action takes its name from this label.
const item = useSpeedDialItemContext();
item.hasLabel = true;
tryOnScopeDispose(() => (item.hasLabel = false));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    :id="item.labelId"
    data-slot="speed-dial-label"
    :class="
      cn(
        'pointer-events-none rounded-md bg-popover px-1.5 py-0.5 text-sm whitespace-nowrap text-popover-foreground shadow-md',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

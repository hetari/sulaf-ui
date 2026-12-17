<script setup lang="ts">
import { X } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useTourContext } from "./context";
import type { TourPartProps } from "./types";

const props = withDefaults(defineProps<TourPartProps>(), { as: "button" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useTourContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    type="button"
    data-slot="tour-close"
    aria-label="Close tour"
    :disabled="root.required.value"
    :class="
      cn(
        'absolute end-4 top-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4',
        props.class,
      )
    "
    @click="root.close()"
  >
    <slot><X /></slot>
  </Primitive>
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { useTourContext } from "./context";
import type { TourSpotlightProps } from "./types";

const props = defineProps<TourSpotlightProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "to"));

const root = useTourContext();
</script>

<template>
  <Teleport :to="props.to ?? 'body'">
    <Primitive
      v-if="root.open.value"
      v-bind="forwarded"
      data-slot="tour-spotlight"
      data-state="open"
      aria-hidden="true"
      :style="{ clipPath: root.clipPath.value }"
      :class="
        cn(
          'pointer-events-none fixed inset-0 z-50 bg-black/50 animate-in fade-in-0 motion-reduce:animate-none',
          root.transitioning.value &&
            'transition-[clip-path] duration-300 motion-reduce:transition-none',
          props.class,
        )
      "
    />
  </Teleport>
</template>

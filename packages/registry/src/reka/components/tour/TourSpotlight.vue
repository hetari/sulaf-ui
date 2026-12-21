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
  <Teleport v-if="root.shown.value" :to="props.to ?? 'body'">
    <Primitive
      v-bind="forwarded"
      data-slot="tour-spotlight"
      :data-state="root.open.value ? 'open' : 'closed'"
      aria-hidden="true"
      :style="{ clipPath: root.clipPath.value }"
      :class="
        cn(
          'fixed inset-0 z-50 bg-black/80 data-[state=closed]:pointer-events-none',
          // A transition, so a tour that opens again while it closes turns around.
          !root.disableAnimation.value &&
            'transition-opacity duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:opacity-0 data-[state=closed]:duration-125 starting:opacity-0',
          // A tour that is not modal leaves the page active.
          !root.modal.value && 'pointer-events-none',
          props.class,
        )
      "
    />
  </Teleport>
</template>

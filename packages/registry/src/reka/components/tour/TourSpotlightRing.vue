<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { useTourContext } from "./context";
import type { TourSpotlightRingProps } from "./types";

const props = defineProps<TourSpotlightRingProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "to"));

const root = useTourContext();
const style = computed(() => {
  const area = root.spotlightRect.value;
  return (
    area && {
      left: `${area.x}px`,
      top: `${area.y}px`,
      width: `${area.width}px`,
      height: `${area.height}px`,
    }
  );
});
</script>

<template>
  <Teleport :to="props.to ?? 'body'">
    <Primitive
      v-if="root.open.value && style"
      v-bind="forwarded"
      data-slot="tour-spotlight-ring"
      data-state="open"
      aria-hidden="true"
      :style="style"
      :class="
        cn(
          'pointer-events-none fixed z-50 rounded-md ring-2 ring-primary animate-in fade-in-0 motion-reduce:animate-none',
          root.transitioning.value &&
            'transition-[left,top,width,height] duration-300 motion-reduce:transition-none',
          props.class,
        )
      "
    />
  </Teleport>
</template>

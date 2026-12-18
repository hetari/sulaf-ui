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
// A centered step has no ring, so the ring fades out on the way there.
const isOpen = computed(() => root.open.value && Boolean(root.targetElement.value));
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
  <Teleport v-if="root.shown.value && style" :to="props.to ?? 'body'">
    <Primitive
      v-bind="forwarded"
      data-slot="tour-spotlight-ring"
      :data-state="isOpen ? 'open' : 'closed'"
      aria-hidden="true"
      :style="style"
      :class="
        cn(
          'pointer-events-none fixed z-50 border-ring ring-[3px] ring-ring/50',
          // A transition, not an animation, so a `class` can still animate the ring.
          !root.disableAnimation.value &&
            'transition-opacity duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-none data-[state=closed]:opacity-0 data-[state=closed]:duration-125 starting:opacity-0',
          props.class,
        )
      "
    />
  </Teleport>
</template>

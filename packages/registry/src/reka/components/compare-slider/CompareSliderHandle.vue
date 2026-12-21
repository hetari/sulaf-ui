<script setup lang="ts">
import { ChevronsUpDown } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { SliderThumb, useForwardProps } from "reka-ui";

import { injectCompareSliderContext } from "./context";
import type { CompareSliderHandleProps } from "./types";

const props = defineProps<CompareSliderHandleProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const { vertical, disabled, gliding } = injectCompareSliderContext();
</script>

<template>
  <!-- The children ignore the pointer, so a press on the grip grabs it without a jump. -->
  <SliderThumb
    v-bind="forwarded"
    data-slot="compare-slider-handle"
    aria-label="Comparison position"
    :class="
      cn(
        'group z-10 flex items-center justify-center bg-background outline-none *:pointer-events-none after:absolute',
        vertical
          ? 'inset-x-0 h-0.5 after:inset-x-0 after:-inset-y-3'
          : 'inset-y-0 w-0.5 after:-inset-x-3 after:inset-y-0',
        disabled && 'pointer-events-none',
        // Reka places the handle with these edges, so they move with the cut of the two sides.
        gliding &&
          'motion-safe:transition-[left,right,top] motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
        props.class,
      )
    "
  >
    <slot>
      <!-- The transition is only for the pointer, so the keyboard focus ring shows at once. -->
      <span
        class="flex size-8 shrink-0 items-center justify-center rounded-full border bg-background text-foreground shadow-sm ring-ring/50 group-hover:ring-3 group-focus-visible:ring-3 motion-safe:group-not-focus-visible:transition-[box-shadow,scale] motion-safe:group-not-focus-visible:duration-150 motion-safe:group-not-focus-visible:ease-out motion-safe:group-active:scale-95"
      >
        <ChevronsUpDown :class="cn('size-4', !vertical && 'rotate-90')" aria-hidden="true" />
      </span>
    </slot>
  </SliderThumb>
</template>

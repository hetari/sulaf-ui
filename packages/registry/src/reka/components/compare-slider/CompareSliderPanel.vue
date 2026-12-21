<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectCompareSliderContext, provideCompareSliderSide } from "./context";
import type { CompareSliderBeforeProps } from "./types";

// Shared by `CompareSliderBefore` and `CompareSliderAfter`.
const props = defineProps<CompareSliderBeforeProps & { side: "before" | "after" }>();

const { position, vertical, rtl, gliding } = injectCompareSliderContext();
provideCompareSliderSide(props.side);

const clipPath = computed(() => {
  const before = props.side === "before";
  const cut = `${before ? 100 - position.value : position.value}%`;
  if (vertical.value) return before ? `inset(0 0 ${cut} 0)` : `inset(${cut} 0 0 0)`;
  // In `rtl` the "before" side is on the right.
  return before === rtl.value ? `inset(0 0 0 ${cut})` : `inset(0 ${cut} 0 0)`;
});
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="`compare-slider-${side}`"
    :class="
      cn(
        'absolute inset-0 size-full [&>img]:size-full [&>img]:object-cover',
        // Keep the time and the curve the same as in the handle.
        gliding &&
          'motion-safe:transition-[clip-path] motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
        props.class,
      )
    "
    :style="{ clipPath }"
  >
    <slot />
  </Primitive>
</template>

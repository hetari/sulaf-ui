<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import type { PrimitiveProps } from "reka-ui";
import { computed } from "vue";
import type { HTMLAttributes } from "vue";

import { injectCompareSliderContext, provideCompareSliderSide } from "./context";

// Shared by `CompareSliderBefore` and `CompareSliderAfter`.
const props = defineProps<
  PrimitiveProps & { side: "before" | "after"; class?: HTMLAttributes["class"] }
>();

const { position, vertical, rtl } = injectCompareSliderContext();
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
    :class="cn('absolute inset-0 size-full [&>img]:size-full [&>img]:object-cover', props.class)"
    :style="{ clipPath }"
  >
    <slot />
  </Primitive>
</template>

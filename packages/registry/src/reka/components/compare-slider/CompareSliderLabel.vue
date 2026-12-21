<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { injectCompareSliderContext, injectCompareSliderSide } from "./context";
import type { CompareSliderLabelProps } from "./types";

const props = withDefaults(defineProps<CompareSliderLabelProps>(), { as: "span" });
const { vertical } = injectCompareSliderContext();
const side = injectCompareSliderSide();
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="compare-slider-label"
    :class="
      cn(
        'absolute rounded-full bg-background/75 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-md',
        side === 'before' ? 'inset-s-3 top-3' : vertical ? 'inset-s-3 bottom-3' : 'inset-e-3 top-3',
        props.class,
      )
    "
  >
    <slot>{{ side === "before" ? "Before" : "After" }}</slot>
  </Primitive>
</template>

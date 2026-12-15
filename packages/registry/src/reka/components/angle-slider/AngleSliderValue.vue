<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { injectAngleSliderContext } from "./context";
import type { AngleSliderValueProps } from "./types";

const props = withDefaults(defineProps<AngleSliderValueProps>(), { unit: "°" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "unit"));
const { values } = injectAngleSliderContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    dir="ltr"
    data-slot="angle-slider-value"
    :class="
      cn(
        'pointer-events-none absolute inset-0 flex items-center justify-center',
        'text-sm font-medium text-muted-foreground tabular-nums',
        props.class,
      )
    "
  >
    <slot :model-value="values">
      {{ values.map((value) => `${value}${unit}`).join(" - ") }}
    </slot>
  </Primitive>
</template>

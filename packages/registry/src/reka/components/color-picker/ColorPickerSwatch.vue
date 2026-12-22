<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ColorSwatch, useForwardProps } from "reka-ui";

import type { ColorPickerSwatchProps } from "./types";

const props = defineProps<ColorPickerSwatchProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <ColorSwatch
    v-slot="swatch"
    v-bind="forwarded"
    data-slot="color-picker-swatch"
    :class="
      cn(
        'size-5 shrink-0 rounded-md ring-1 ring-foreground/10 forced-colors:outline-1 forced-colors:outline-solid',
        'bg-(--reka-color-swatch-color)',
        props.class,
      )
    "
  >
    <slot v-bind="swatch" />
  </ColorSwatch>
</template>

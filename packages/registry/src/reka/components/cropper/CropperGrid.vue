<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import type { CropperGridProps } from "./types";

const props = withDefaults(defineProps<CropperGridProps>(), {
  as: "div",
  axis: "horizontal",
});
</script>

<template>
  <!-- Two lines that split the crop area in three. -->
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="cropper-grid"
    :data-axis="props.axis"
    aria-hidden="true"
    :class="
      cn(
        'pointer-events-none absolute border-background/60',
        props.axis === 'horizontal'
          ? 'inset-x-0 inset-y-1/3 border-y'
          : 'inset-x-1/3 inset-y-0 border-x',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

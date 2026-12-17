<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import type { TourPartProps } from "./types";

const props = withDefaults(defineProps<TourPartProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="tour-footer"
    :class="cn('flex flex-col-reverse gap-1.5 sm:flex-row sm:justify-end', props.class)"
  >
    <slot />
  </Primitive>
</template>

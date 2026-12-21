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
    data-slot="tour-header"
    :class="cn('flex flex-col gap-1.5 text-center sm:text-start', props.class)"
  >
    <slot />
  </Primitive>
</template>

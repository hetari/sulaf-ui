<script setup lang="ts">
import { ChevronLeft } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTourContext } from "./context";
import type { TourButtonProps } from "./types";

const props = withDefaults(defineProps<TourButtonProps>(), { variant: "outline", size: "sm" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useTourContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="tour-prev"
    aria-label="Previous step"
    :class="props.class"
    :disabled="root.isFirst.value"
    @click="root.prev()"
  >
    <slot><ChevronLeft />Previous</slot>
  </Button>
</template>

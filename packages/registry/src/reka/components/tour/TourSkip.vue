<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTourContext } from "./context";
import type { TourButtonProps } from "./types";

const props = withDefaults(defineProps<TourButtonProps>(), { variant: "ghost", size: "sm" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useTourContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="tour-skip"
    aria-label="Skip tour"
    :class="props.class"
    :disabled="root.required.value"
    @click="root.skip()"
  >
    <slot>Skip</slot>
  </Button>
</template>

<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTourContext } from "./context";
import type { TourButtonProps } from "./types";

const props = withDefaults(defineProps<TourButtonProps>(), { size: "sm" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useTourContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="tour-next"
    :class="props.class"
    @click="root.next()"
  >
    <slot :is-last="root.isLast.value">{{ root.isLast.value ? "Done" : "Next" }}</slot>
  </Button>
</template>

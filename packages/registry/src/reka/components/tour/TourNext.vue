<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";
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
    :aria-label="root.isLast.value ? 'Finish tour' : 'Next step'"
    :class="props.class"
    @click="root.next()"
  >
    <slot :is-last="root.isLast.value">
      {{ root.isLast.value ? "Finish" : "Next" }}
      <ChevronRight v-if="!root.isLast.value" />
    </slot>
  </Button>
</template>

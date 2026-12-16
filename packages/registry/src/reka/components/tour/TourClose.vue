<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTourContext } from "./context";
import type { TourButtonProps } from "./types";

const props = withDefaults(defineProps<TourButtonProps>(), { variant: "ghost", size: "icon-xs" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const root = useTourContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="tour-close"
    aria-label="Close tour"
    :disabled="root.required.value"
    :class="cn('absolute end-2 top-2', props.class)"
    @click="root.close()"
  >
    <slot><X /></slot>
  </Button>
</template>

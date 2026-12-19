<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";

import { useTourContext } from "./context";
import type { TourPartProps } from "./types";

const props = withDefaults(defineProps<TourPartProps>(), { as: "button" });
const root = useTourContext();
</script>

<template>
  <Button
    :as="props.as"
    :as-child="props.asChild"
    type="button"
    data-slot="tour-close"
    aria-label="Close tour"
    variant="ghost"
    size="icon-sm"
    :disabled="root.required.value"
    :class="cn('absolute inset-e-2 top-2 pointer-coarse:size-11', props.class)"
    @click="root.close()"
  >
    <slot><X /></slot>
  </Button>
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { provide, toRef } from "vue";

import { ACTION_BAR_KEY } from "./context";
import type { ActionBarSelectionProps } from "./types";
import { useActionBar } from "./useActionBar";

const props = defineProps<ActionBarSelectionProps>();
const forwarded = reactiveOmit(props, "class");

// The selection is a row in both orientations, so its separator stays upright.
provide(ACTION_BAR_KEY, { ...useActionBar(), orientation: toRef(() => "horizontal" as const) });
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="action-bar-selection"
    aria-live="polite"
    :class="
      cn(
        'flex items-center justify-between gap-1.5 rounded-md border py-0.5 ps-2.5 pe-1 text-sm font-medium tabular-nums',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

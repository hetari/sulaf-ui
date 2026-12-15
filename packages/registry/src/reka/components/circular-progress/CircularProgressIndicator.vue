<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ProgressIndicator } from "reka-ui";

import { injectCircularProgressContext } from "./context";
import type { CircularProgressIndicatorProps } from "./types";

const props = withDefaults(defineProps<CircularProgressIndicatorProps>(), { as: "svg" });
const forwarded = reactiveOmit(props, "class");
const { size } = injectCircularProgressContext();
</script>

<template>
  <ProgressIndicator
    v-bind="forwarded"
    data-slot="circular-progress-indicator"
    :viewBox="`0 0 ${size} ${size}`"
    fill="none"
    aria-hidden="true"
    focusable="false"
    :class="
      cn(
        'absolute inset-0 size-full -rotate-90 rtl:-scale-y-100',
        'data-[state=indeterminate]:motion-safe:animate-spin',
        'data-[state=indeterminate]:motion-reduce:animate-pulse',
        props.class,
      )
    "
  >
    <slot />
  </ProgressIndicator>
</template>

<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ProgressIndicator, injectProgressRootContext } from "reka-ui";
import { ref, watch } from "vue";

import { injectCircularProgressContext } from "./context";
import type { CircularProgressIndicatorProps } from "./types";

const props = withDefaults(defineProps<CircularProgressIndicatorProps>(), { as: "svg" });
const forwarded = reactiveOmit(props, "class");
const { size, disableAnimation } = injectCircularProgressContext();
const { progressState } = injectProgressRootContext();

// When a value arrives, the ring finishes its turn, so the arc does not jump back to the top.
const finishingTurn = ref(false);
watch(
  () => progressState.value === "indeterminate",
  (indeterminate) => {
    finishingTurn.value = !indeterminate;
  },
);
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
        !disableAnimation && [
          'data-[state=indeterminate]:motion-safe:animate-spin',
          'data-[state=indeterminate]:motion-reduce:animate-pulse',
          finishingTurn && 'motion-safe:animate-spin',
        ],
        props.class,
      )
    "
    @animationiteration.self="finishingTurn = false"
  >
    <slot />
  </ProgressIndicator>
</template>

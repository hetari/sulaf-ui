<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { computed } from "vue";

import { useTimerContext } from "./context";
import type { TimerButtonProps } from "./types";

const props = withDefaults(defineProps<TimerButtonProps>(), { as: "button", size: "sm" });
const delegated = reactiveOmit(props, "action", "variant", "class");

defineSlots<{
  /** Replaces the text. */
  default?: () => unknown;
}>();

const timer = useTimerContext();
const { elapsed, running, completed, dated } = timer;

// A date runs by itself, so no button works.
const inactive = computed(() => {
  if (dated.value) return true;
  if (props.action === "start") return running.value;
  if (props.action === "pause") return !running.value;
  return !elapsed.value;
});

const label = computed(() => {
  if (props.action === "pause") return "Pause";
  if (props.action === "reset") return "Reset";
  return elapsed.value && !running.value && !completed.value ? "Resume" : "Start";
});
</script>

<template>
  <!-- No native `disabled`: the button would lose keyboard focus when its state changes. -->
  <Button
    v-bind="delegated"
    :variant="variant ?? (action === 'reset' ? 'ghost' : 'outline')"
    type="button"
    :aria-disabled="inactive || undefined"
    :data-slot="`timer-${action}`"
    :class="
      cn(
        'aria-disabled:pointer-events-none aria-disabled:opacity-50',
        // A dimmed button would also dim its focus ring, so only the text fades then.
        'aria-disabled:focus-visible:text-muted-foreground aria-disabled:focus-visible:opacity-100',
        // 'Start' turns into 'Resume', and the row must not move.
        action === 'start' && props.size === 'sm' && 'min-w-20',
        props.class,
      )
    "
    @click="inactive || timer[action]()"
  >
    <slot>{{ label }}</slot>
  </Button>
</template>
